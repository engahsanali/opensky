using System;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Imaging;
using System.IO;
using System.IO.Pipes;
using System.Runtime.InteropServices;
using System.Security.AccessControl;
using System.Security.Principal;
using System.Text;
using System.Web.Script.Serialization;
using System.Windows.Automation;
using System.Windows.Forms;

public sealed class Request {
  public int id, maxSide;
  public bool full, named;
  public System.Drawing.Point? at;
  public string method, window, value, format;
  public ControlInfo control;
  public Rectangle? region;
  public InputEvent[] events;
}

public sealed class InputEvent {
  public string type;
  public int x, y, key, delta;
  public bool up;
}

public sealed partial class ActiveWindow {
  // x64 INPUT. Mouse and keyboard share a union with different tag offsets.
  [StructLayout(LayoutKind.Explicit, Size = 40)]
  struct Input {
    [FieldOffset(0)] public int type;
    [FieldOffset(8)] public int x;
    [FieldOffset(12)] public int y;
    [FieldOffset(16)] public int data;
    [FieldOffset(20)] public int flags;
    [FieldOffset(32)] public long mouseTag;
    [FieldOffset(24)] public long keyTag;
  }
  [DllImport("user32.dll")] static extern uint SendInput(int count, Input[] events, int size);
  [DllImport("user32.dll")] static extern IntPtr MonitorFromPoint(Point point, int fallback);
  [DllImport("shcore.dll")] static extern int GetDpiForMonitor(IntPtr monitor, int kind, out uint x, out uint y);
  [DllImport("kernel32.dll")] static extern bool GetNamedPipeClientProcessId(IntPtr pipe, out int pid);

  static object MonitorInfo(Screen screen, Rectangle area) {
    uint x, y;
    if (GetDpiForMonitor(MonitorFromPoint(screen.Bounds.Location, 2), 0, out x, out y) != 0)
      throw new InvalidOperationException();
    return new { monitorId = screen.DeviceName, physicalOriginX = area.X, physicalOriginY = area.Y,
      physicalWidth = area.Width, physicalHeight = area.Height, dpiScale = x / 96.0 };
  }

  static object Capture(Request r) {
    if (SetThreadDpiAwarenessContext(new IntPtr(-4)) == IntPtr.Zero) throw new InvalidOperationException();
    var area = r.region ?? Screen.PrimaryScreen.Bounds;
    if ((long)area.X + area.Width > int.MaxValue || (long)area.Y + area.Height > int.MaxValue)
      throw new ArgumentException();
    var screen = Screen.FromRectangle(area);
    if (area.Width <= 0 || area.Height <= 0 || (long)area.Width * area.Height > 32000000 ||
        !screen.Bounds.Contains(area)) throw new ArgumentException();
    bool jpeg = r.format == "jpeg";
    using (var bitmap = new Bitmap(area.Width, area.Height, PixelFormat.Format24bppRgb))
    using (var graphics = Graphics.FromImage(bitmap))
    using (var stream = new MemoryStream()) {
      graphics.CopyFromScreen(area.Location, Point.Empty, area.Size);
      var size = area.Size;
      var format = jpeg ? ImageFormat.Jpeg : ImageFormat.Png;
      if (r.maxSide > 0 && r.maxSide < Math.Max(area.Width, area.Height)) {
        double scale = (double)r.maxSide / Math.Max(area.Width, area.Height);
        size = new Size(Math.Max(1, (int)Math.Floor(area.Width * scale + .5)),
          Math.Max(1, (int)Math.Floor(area.Height * scale + .5)));
        using (var resized = new Bitmap(bitmap, size)) resized.Save(stream, format);
      } else bitmap.Save(stream, format);
      return new { format = jpeg ? "jpeg" : "png", data = Convert.ToBase64String(stream.ToArray()),
        bounds = MonitorInfo(screen, area), imageWidth = size.Width, imageHeight = size.Height,
        captureId = Guid.NewGuid().ToString("N"), timestamp = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() };
    }
  }

  bool Send(InputEvent[] events) {
    if (events == null || events.Length == 0 || events.Length > 128) return false;
    var batch = new Input[events.Length];
    var area = SystemInformation.VirtualScreen;
    const long tag = 0x4F534B59;
    for (int i = 0; i < events.Length; i++) {
      var e = events[i];
      var input = new Input { mouseTag = tag };
      switch (e.type) {
        case "key":
          if (e.key < 8 || e.key > 254) return false;
          input = new Input { type = 1, x = e.key, y = e.up ? 2 : 0, keyTag = tag };
          break;
        case "move":
          if (!area.Contains(e.x, e.y)) return false;
          input.flags = 0xc001;
          input.x = (int)Math.Ceiling((e.x - area.X) * 65536.0 / area.Width);
          input.y = (int)Math.Ceiling((e.y - area.Y) * 65536.0 / area.Height);
          break;
        case "left": input.flags = e.up ? 4 : 2; break;
        case "right": input.flags = e.up ? 16 : 8; break;
        case "wheel": input.flags = 2048; input.data = e.delta; break;
        default: return false;
      }
      batch[i] = input;
    }
    return Active() && SendInput(batch.Length, batch, 40) == batch.Length;
  }

  bool Change(Request r) {
    // Legacy keyboard observations have a window-scoped field identity.
    if (r.method == "setValue" && r.control.role == null) {
      var element = AutomationElement.FocusedElement;
      object pattern;
      if (element == null || element.Current.IsPassword || !element.Current.IsEnabled ||
          element.Current.IsOffscreen || element.Current.ProcessId != owner ||
          Identity(element, window) != r.control.id || r.value == null ||
          !element.TryGetCurrentPattern(ValuePattern.Pattern, out pattern) ||
          ((ValuePattern)pattern).Current.IsReadOnly || !element.Current.HasKeyboardFocus || !Active()) return false;
      ((ValuePattern)pattern).SetValue(r.value);
      return true;
    }
    var c = r.control;
    Probe((int)Math.Floor(c.x + c.width / 2), (int)Math.Floor(c.y + c.height / 2));
    if (target == null || !c.Same(controls[0]) || !Active()) return false;
    switch (r.method) {
      case "matches": case "checkTarget": return true;
      case "invoke": case "press": return Press();
      case "pressFocused":
        if ((r.value != "Enter" && r.value != "Tab") || target.Current.IsPassword ||
            !target.Current.IsEnabled || !target.Current.HasKeyboardFocus) return false;
        int code = r.value == "Enter" ? 13 : 9;
        return Send(new InputEvent[] {
          new InputEvent { type = "key", key = code },
          new InputEvent { type = "key", key = code, up = true }
        });
      case "focus":
        if (!controls[0].focusable || !Active()) return false;
        target.SetFocus();
        return true;
      case "setValue":
        object value;
        if (!controls[0].writable || r.value == null ||
            !target.TryGetCurrentPattern(ValuePattern.Pattern, out value) ||
            ((ValuePattern)value).Current.IsReadOnly || target.Current.IsPassword ||
            !target.Current.HasKeyboardFocus || !target.Current.IsEnabled || !Active()) return false;
        ((ValuePattern)value).SetValue(r.value);
        return Active() && target.Current.HasKeyboardFocus && ((ValuePattern)value).Current.Value == r.value;
      default: return false;
    }
  }

  static object Run(Request r, int parent) {
    if (r.method == "ping") return "pong";
    if (r.method == "capture") return Capture(r);
    if (r.method == "getForegroundWindow") return Focus(parent);
    // Empty foreground during a handoff is retryable only on reads.
    if (r.method == "snapshot" || r.method == "matches" || r.method == "checkTarget")
      for (int i = 0; i < 2 && GetForegroundWindow() == IntPtr.Zero; i++)
        System.Threading.Thread.Sleep(15);
    var view = r.at.HasValue ? new ActiveWindow(parent, r.at.Value.X, r.at.Value.Y) : new ActiveWindow(parent);
    if (r.method == "snapshot") {
      if (!r.full) view.budget = 40;
      view.Walk(r.named);
      var screen = Screen.FromHandle(view.handle);
      if (!view.Active()) return null;
      return new { view.window, view.controls, partial = view.Done(), view.truncated, monitor = MonitorInfo(screen, screen.Bounds) };
    }
    if (view.window != r.window) return false;
    if (r.method == "sendInput") return view.Send(r.events);
    return r.control != null && view.Change(r);
  }

  [MTAThread]
  static int Main(string[] args) {
    try {
      using (var parent = Process.GetProcessById(int.Parse(args[0]))) {
        parent.Exited += delegate { Environment.Exit(0); };
        parent.EnableRaisingEvents = true;
        if (parent.HasExited || SetThreadDpiAwarenessContext(new IntPtr(-4)) == IntPtr.Zero) return 1;
        var acl = new PipeSecurity();
        acl.SetAccessRuleProtection(true, false);
        acl.AddAccessRule(new PipeAccessRule(WindowsIdentity.GetCurrent().User,
          PipeAccessRights.FullControl, AccessControlType.Allow));
        acl.AddAccessRule(new PipeAccessRule(new SecurityIdentifier(WellKnownSidType.NetworkSid, null),
          PipeAccessRights.FullControl, AccessControlType.Deny));
        var utf8 = new UTF8Encoding(false, true);
        var json = new JavaScriptSerializer { MaxJsonLength = 160 * 1024 * 1024 };
        using (var pipe = new NamedPipeServerStream(args[1], PipeDirection.InOut, 1,
          PipeTransmissionMode.Byte, PipeOptions.None, 65536, 65536, acl)) {
          Console.WriteLine("ready");
          pipe.WaitForConnection();
          int pid;
          if (!GetNamedPipeClientProcessId(pipe.SafePipeHandle.DangerousGetHandle(), out pid) || pid != parent.Id) return 1;
          using (var reader = new StreamReader(pipe, utf8))
          using (var writer = new StreamWriter(pipe, utf8) { AutoFlush = true }) {
            string line;
            while ((line = reader.ReadLine()) != null && line.Length <= 131072) {
              var r = json.Deserialize<Request>(line);
              object result = null;
              try { result = Run(r, pid); } catch (Exception) { /* Unknown, never replay. */ }
              writer.WriteLine(json.Serialize(new { r.id, result }));
            }
          }
        }
      }
      return 0;
    } catch (Exception) { return 1; }
  }
}
