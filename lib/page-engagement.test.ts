import assert from "node:assert/strict";
import { mock } from "node:test";
import { it, expect, vi } from "vitest";
import { observePageEngagement, observeVisibleMilestones, pageOnlyEvent } from "./page-engagement";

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
    assert.deepEqual(pageOnlyEvent({ type: "vital", url: "/vendors?q=private", route: "/vendors" }), { type: "vital", url: "https://example.org/vendors", route: "/vendors" });
    assert.equal(pageOnlyEvent({ type: "vital", url: "/review/log" }), null);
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

it("counts one reach and 30 cumulative seconds only while both the example and tab are visible", () => {
  vi.useFakeTimers();
  const doc = Object.assign(new EventTarget(), {
    visibilityState: "visible",
    documentElement: { clientHeight: 800 },
  });
  vi.stubGlobal("document", doc);
  vi.stubGlobal("window", Object.assign(new EventTarget(), {
    location: new URL("https://example.org/guide"), setTimeout, clearTimeout,
  }));
  let intersect!: (visible: boolean) => void;
  class Observer {
    constructor(callback: IntersectionObserverCallback) {
      intersect = (isIntersecting) => callback(
        [{ isIntersecting } as IntersectionObserverEntry], this as unknown as IntersectionObserver,
      );
    }
    observe() {}
    disconnect() {}
  }
  vi.stubGlobal("IntersectionObserver", Observer);
  const report = vi.fn();
  try {
    const stop = observeVisibleMilestones("/guide", [0, 30], report, {} as HTMLElement);
    vi.advanceTimersByTime(60_000);
    expect(report).not.toHaveBeenCalled();
    intersect(true);
    vi.advanceTimersByTime(10_000);
    intersect(false);
    vi.advanceTimersByTime(60_000);
    doc.visibilityState = "hidden";
    doc.dispatchEvent(new Event("visibilitychange"));
    intersect(true);
    vi.advanceTimersByTime(60_000);
    expect(report.mock.calls).toEqual([[0]]);
    doc.visibilityState = "visible";
    doc.dispatchEvent(new Event("visibilitychange"));
    vi.advanceTimersByTime(19_999);
    expect(report.mock.calls).toEqual([[0]]);
    vi.advanceTimersByTime(1);
    intersect(false);
    intersect(true);
    vi.advanceTimersByTime(60_000);
    stop();
    expect(report.mock.calls).toEqual([[0], [30]]);
  } finally {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  }
});
