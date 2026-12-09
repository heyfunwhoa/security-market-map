import assert from "node:assert/strict";
import { mock } from "node:test";
import { it } from "vitest";
import { observePageEngagement, pageOnlyEvent } from "./page-engagement";

it("counts visible time once per milestone, pausing in background and starting over on navigation", () => {
  mock.timers.enable({ apis: ["Date", "setTimeout"] });
  mock.method(performance, "now", () => Date.now());
  const tab = Object.assign(new EventTarget(), {
    location: new URL("https://example.org/a?filter=private#section"),
    setTimeout, clearTimeout,
  });
  const doc = Object.assign(new EventTarget(), { visibilityState: "hidden" });
  Object.defineProperty(globalThis, "window", { configurable: true, value: tab });
  Object.defineProperty(globalThis, "document", { configurable: true, value: doc });
  const events: string[] = [];
  function visit(page: string) {
    return observePageEngagement(page, (seconds) => events.push(page + ":" + seconds));
  }
  function visibility(state: string) {
    doc.visibilityState = state;
    doc.dispatchEvent(new Event("visibilitychange"));
  }
  try {
    assert.equal(pageOnlyEvent({ type: "event", url: tab.location.href })?.url, "https://example.org/a");
    assert.equal(pageOnlyEvent({ type: "pageview", url: "/review/log?record=1" }), null);
    const leaveA = visit("/a");
    mock.timers.tick(70_000);
    visibility("visible");
    mock.timers.tick(20_000);
    visibility("hidden");
    mock.timers.tick(60_000);
    visibility("visible");
    mock.timers.tick(9_999);
    assert.deepEqual(events, []);
    mock.timers.tick(1);
    assert.deepEqual(events, ["/a:30"]);
    tab.dispatchEvent(new Event("pagehide"));
    mock.timers.tick(60_000);
    tab.dispatchEvent(new Event("pageshow"));
    mock.timers.tick(30_000);
    visibility("visible");
    mock.timers.tick(65_000);
    assert.deepEqual(events, ["/a:30", "/a:60"]);
    leaveA();

    tab.location.pathname = "/b";
    const leaveB = visit("/b");
    mock.timers.tick(29_000);
    tab.location.pathname = "/a";
    mock.timers.tick(1_000); // Old callback races React's cleanup on navigation.
    leaveB();
    const leaveAgain = visit("/a");
    mock.timers.tick(30_000);
    leaveAgain();
    mock.timers.tick(60_000);
    assert.deepEqual(events, ["/a:30", "/a:60", "/a:30"]);
  } finally {
    Reflect.deleteProperty(globalThis, "document");
    Reflect.deleteProperty(globalThis, "window");
    mock.restoreAll();
    mock.timers.reset();
  }
});
