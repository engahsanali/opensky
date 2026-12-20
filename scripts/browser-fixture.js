// The load event can precede Chromium's first frame on a cold X11 display.
// Wait for the fixture's content, including when it painted before we attached.
// Never retry a command or its preview.
function waitForFixturePaint(wc) {
  return wc.executeJavaScript(`new Promise((resolve, reject) => {
    const observer = new PerformanceObserver((list) => {
      if (!list.getEntriesByName("first-contentful-paint").length) return;
      clearTimeout(timer);
      observer.disconnect();
      resolve();
    });
    const timer = setTimeout(() => {
      observer.disconnect();
      reject(Error("Browser fixture did not paint"));
    }, 5000);
    observer.observe({ type: "paint", buffered: true });
  })`);
}

module.exports = { waitForFixturePaint };
