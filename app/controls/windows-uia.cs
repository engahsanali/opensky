using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Windows;
using System.Windows.Automation;

public sealed class ControlInfo {
  public string id, role, name;
  public bool enabled, focused, sensitive, focusable, writable, invokable, browser;
  public double x, y, width, height;
  public bool? state;

  public bool Same(ControlInfo other) {
    return other != null && enabled == other.enabled && sensitive == other.sensitive && id == other.id && role == other.role && name == other.name &&
      x == other.x && y == other.y && width == other.width && height == other.height && state == other.state;
  }
}

public sealed class Place {
  public string id;
  public double x, y, width, height;

  public static Place From(Rect box) {
    return box.IsEmpty || box.Width < 1 || box.Height < 1 ? null :
      new Place { x = box.X, y = box.Y, width = box.Width, height = box.Height };
  }
}

public sealed class FocusInfo {
  public string window;
  public Place frame, field;
}

public sealed partial class ActiveWindow {
  [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] static extern int GetWindowThreadProcessId(IntPtr window, out int pid);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr window);
  [DllImport("user32.dll")] static extern bool IsWindowEnabled(IntPtr window);
  [DllImport("user32.dll")] static extern bool IsIconic(IntPtr window);
  [DllImport("user32.dll")] static extern IntPtr SetThreadDpiAwarenessContext(IntPtr context);
  [DllImport("user32.dll")] static extern IntPtr GetAncestor(IntPtr window, int flags);
  [DllImport("user32.dll")] static extern IntPtr WindowFromPoint(Pixel point);
  struct Pixel { public int x, y; }

  public string window;
  public List<ControlInfo> controls = new List<ControlInfo>();
  public bool truncated;
  readonly IntPtr handle;
  readonly Pixel? anchor;
  readonly int owner, self;
  readonly bool browser;
  readonly AutomationElement root;
  readonly CacheRequest cache = new CacheRequest();
  readonly TreeWalker walker = TreeWalker.ControlViewWalker;
  readonly Stopwatch timer = Stopwatch.StartNew();
  int remaining = 512;
  AutomationElement target;

  static string Identity(AutomationElement element, string prefix) {
    int[] id = element.GetRuntimeId();
    if (id == null || id.Length == 0) throw new InvalidOperationException();
    using (var sha = SHA256.Create()) {
      var bytes = Encoding.UTF8.GetBytes(prefix + ":" + String.Join(".", id));
      return BitConverter.ToString(sha.ComputeHash(bytes)).Replace("-", "").ToLowerInvariant();
    }
  }

  public ActiveWindow(int self) : this(self, null) {}

  public ActiveWindow(int self, int x, int y) : this(self, new Pixel { x = x, y = y }) {}

  ActiveWindow(int self, Pixel? point) {
    this.self = self;
    // PER_MONITOR_AWARE_V2 keeps the native hit test in UIA physical pixels.
    if (SetThreadDpiAwarenessContext(new IntPtr(-4)) == IntPtr.Zero)
      throw new InvalidOperationException();
    anchor = point;
    handle = point.HasValue ? GetAncestor(WindowFromPoint(point.Value), 2) : GetForegroundWindow();
    GetWindowThreadProcessId(handle, out owner);
    if (self <= 0 || owner == self || owner <= 0 || !Active()) throw new InvalidOperationException();
    root = AutomationElement.FromHandle(handle);
    if (root.Current.ProcessId == self || root.Current.IsPassword || root.Current.IsOffscreen)
      throw new InvalidOperationException();
    using (var app = Process.GetProcessById(owner))
    {
      window = Identity(root, owner + ":" + app.StartTime.Ticks + ":" + handle);
      browser = app.ProcessName == "chrome" || app.ProcessName == "msedge";
    }
    cache.Add(AutomationElement.HasKeyboardFocusProperty);
    cache.Add(AutomationElement.IsKeyboardFocusableProperty);
    cache.Add(AutomationElement.IsInvokePatternAvailableProperty);
    cache.Add(AutomationElement.ControlTypeProperty);
    cache.Add(AutomationElement.ProcessIdProperty);
    cache.Add(AutomationElement.IsPasswordProperty);
    cache.Add(AutomationElement.IsOffscreenProperty);
    cache.Add(AutomationElement.IsEnabledProperty);
    cache.Add(AutomationElement.BoundingRectangleProperty);
    cache.Add(AutomationElement.IsTogglePatternAvailableProperty);
  }

  public bool Active() {
    int pid;
    var front = GetForegroundWindow();
    bool visible = anchor.HasValue ?
      front != IntPtr.Zero && front != handle && GetAncestor(WindowFromPoint(anchor.Value), 2) == handle :
      front == handle;
    return handle != IntPtr.Zero && visible &&
      GetWindowThreadProcessId(handle, out pid) != 0 && pid == owner &&
      IsWindowVisible(handle) && IsWindowEnabled(handle) && !IsIconic(handle);
  }

  // Which control gets the keys. Only an opaque ID and a place. Its name, kind
  // and text are never asked for.
  public static FocusInfo Focus(int self) {
    var view = new ActiveWindow(self);
    var info = new FocusInfo {
      window = view.window, frame = Place.From(view.root.Current.BoundingRectangle)
    };
    try {
      var element = AutomationElement.FocusedElement;
      if (element != null && element.Current.ProcessId != self && element.Current.HasKeyboardFocus &&
          !Automation.Compare(element, view.root)) {
        var field = Place.From(element.Current.BoundingRectangle);
        if (field != null) {
          field.id = Identity(element, view.window);
          info.field = field;
        }
      }
    } catch (Exception) {
      info.field = null;
    }
    return view.Active() ? info : null;
  }

  bool Allowed(AutomationElement element) {
    var info = element.Cached;
    var type = info.ControlType;
    return info.ProcessId > 0 && info.ProcessId != self && !info.IsOffscreen &&
      (!info.IsPassword || type == ControlType.Edit) && type != ControlType.Spinner;
  }

  static string Role(ControlType type) {
    if (type == ControlType.Edit) return "edit";
    if (type == ControlType.ComboBox) return "combobox";
    if (type == ControlType.List) return "list";
    if (type == ControlType.ListItem) return "listitem";
    if (type == ControlType.Document) return "document";
    if (type == ControlType.Tree) return "tree";
    if (type == ControlType.TreeItem) return "treeitem";
    if (type == ControlType.Table) return "table";
    if (type == ControlType.DataGrid) return "datagrid";
    if (type == ControlType.Slider) return "slider";
    if (type == ControlType.ScrollBar) return "scrollbar";
    if (type == ControlType.Window) return "window";
    if (type == ControlType.Button) return "button";
    if (type == ControlType.Hyperlink) return "link";
    if (type == ControlType.CheckBox) return "checkbox";
    if (type == ControlType.TabItem) return "tab";
    if (type == ControlType.RadioButton) return "radio";
    if (type == ControlType.MenuItem) return "menuitem";
    return null;
  }

  AutomationElement Hit(int x, int y, AutomationElement expected = null) {
    var hwnd = WindowFromPoint(new Pixel { x = x, y = y });
    if (hwnd == IntPtr.Zero || GetAncestor(hwnd, 2 /* GA_ROOT */) != handle) return null;
    var element = AutomationElement.FromPoint(new Point(x, y));
    // A button's caption or icon can be the deepest element at its center.
    for (int i = 0; i < 4 && element != null; i++) {
      if (expected != null && Automation.Compare(element, expected)) return element;
      var type = element.Current.ControlType;
      if (type != ControlType.Text && type != ControlType.Image) return element;
      element = walker.GetParent(element);
    }
    return null;
  }

  // Ignore UIA defaults. A missing pattern must never look like "off".
  static bool? State(AutomationElement element, string role) {
    if (role == "checkbox" || role == "switch") {
      var value = element.GetCurrentPropertyValue(TogglePattern.ToggleStateProperty, true);
      if (value is ToggleState) {
        if ((ToggleState)value == ToggleState.On) return true;
        if ((ToggleState)value == ToggleState.Off) return false;
      }
    } else if (role == "radio" || role == "tab") {
      return element.GetCurrentPropertyValue(SelectionItemPattern.IsSelectedProperty, true) as bool?;
    } else if (role == "menuitem") {
      var value = element.GetCurrentPropertyValue(ExpandCollapsePattern.ExpandCollapseStateProperty, true);
      if (value is ExpandCollapseState) {
        if ((ExpandCollapseState)value == ExpandCollapseState.Expanded) return true;
        if ((ExpandCollapseState)value == ExpandCollapseState.Collapsed) return false;
      }
    }
    return null;
  }

  ControlInfo Read(AutomationElement element) {
    var info = element.Cached;
    string role = Role(info.ControlType);
    var box = info.BoundingRectangle;
    if (role == null || box.IsEmpty || box.Width < 1 || box.Height < 1) return null;
    int x = checked((int)Math.Floor(box.X + box.Width / 2));
    int y = checked((int)Math.Floor(box.Y + box.Height / 2));
    bool container = role == "window" || role == "list" || role == "document" ||
      role == "table" || role == "tree" || role == "datagrid";
    if (!container) {
      var hit = Hit(x, y, element);
      if (hit == null || !Automation.Compare(element, hit)) return null;
    }
    object pattern;
    if (role == "window" && element.TryGetCurrentPattern(WindowPattern.Pattern, out pattern)
        && ((WindowPattern)pattern).Current.IsModal) role = "dialog";
    if (role == "button" && (bool)element.GetCurrentPropertyValue(AutomationElement.IsTogglePatternAvailableProperty))
      role = "switch";
    // Some providers mirror editable content in Name. Only use a separate label.
    bool field = role == "edit" || role == "combobox";
    string name = "";
    if (!info.IsPassword && !container) {
      var label = field ? element.Current.LabeledBy : element;
      if (label != null && !label.Current.IsPassword &&
          (!field || label.Current.ControlType == ControlType.Text)) name = label.Current.Name ?? "";
    }
    if (name.Length > 96) name = "";
    bool writable = field && !info.IsPassword && element.TryGetCurrentPattern(ValuePattern.Pattern, out pattern)
      && !((ValuePattern)pattern).Current.IsReadOnly;
    return new ControlInfo {
      enabled = info.IsEnabled, focused = info.HasKeyboardFocus, sensitive = info.IsPassword,
      writable = writable, focusable = info.IsKeyboardFocusable, browser = browser,
      invokable = (bool)element.GetCachedPropertyValue(AutomationElement.IsInvokePatternAvailableProperty),
      id = Identity(element, info.ProcessId.ToString()), role = role, name = name,
      state = State(element, role),
      x = box.X, y = box.Y, width = box.Width, height = box.Height
    };
  }

  int budget = 600;
  bool Done() { return truncated; }
  bool Done(bool named) {
    // A local name lookup must finish the walk to establish uniqueness.
    // Keep the ordinary model map small even on a busy desktop.
    if (remaining <= 0 || timer.ElapsedMilliseconds >= (named ? 3000 : budget) ||
        (!named && controls.Count >= 96))
      truncated = true;
    return truncated;
  }

  public void Walk(bool named = false) { Visit(root, 0, named); }

  void Visit(AutomationElement parent, int depth, bool named) {
    if (Done(named) || (!named && depth >= 32)) return;
    var node = walker.GetFirstChild(parent, cache);
    if (depth >= 32 && node != null) { truncated = true; return; }
    while (node != null && !Done(named)) {
      remaining--;
      if (Allowed(node)) {
        var row = Read(node);
        if (row != null) controls.Add(row);
        if (!node.Cached.IsPassword && node.Cached.ControlType != ControlType.Edit &&
            node.Cached.ControlType != ControlType.ComboBox) Visit(node, depth + 1, named);
      }
      if (Done(named)) return;
      node = walker.GetNextSibling(node, cache);
    }
  }

  public void Probe(int x, int y) {
    var hit = Hit(x, y);
    if (hit == null) return;
    var node = hit.GetUpdatedCache(cache);
    var ancestor = node;
    for (int depth = 0; depth < 32 && ancestor != null; depth++) {
      if (!Allowed(ancestor) || !ancestor.Cached.IsEnabled) return;
      ancestor = walker.GetParent(ancestor, cache);
      if (ancestor != null && Automation.Compare(ancestor, root)) {
        var row = Read(node);
        object pattern;
        if (row != null && (row.role != "button" ||
            node.TryGetCurrentPattern(InvokePattern.Pattern, out pattern))) {
          target = node;
          controls.Add(row);
        }
        return;
      }
    }
  }

  public bool Press() {
    object pattern;
    if (target == null || controls.Count != 1 || !controls[0].invokable ||
        !target.TryGetCurrentPattern(InvokePattern.Pattern, out pattern)) return false;
    var current = target.GetUpdatedCache(cache);
    if (!Allowed(current) || !controls[0].Same(Read(current)) ||
        !current.Current.IsEnabled || !Active()) return false;
    ((InvokePattern)pattern).Invoke();
    return true;
  }
}
