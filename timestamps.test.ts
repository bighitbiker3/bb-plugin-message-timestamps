import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  formatSentAt,
  formatSentAtIso,
  formatSentAtTitle,
  isUserInitiatedMessage,
  startOfLocalDay,
} from "./timestamps.ts";

describe("isUserInitiatedMessage", () => {
  it("matches only user-initiated user messages", () => {
    assert.equal(isUserInitiatedMessage({ role: "user", initiator: "user" }), true);
    assert.equal(isUserInitiatedMessage({ role: "user", initiator: "agent" }), false);
    assert.equal(
      isUserInitiatedMessage({ role: "user", initiator: "automation" }),
      false,
    );
    assert.equal(isUserInitiatedMessage({ role: "user", initiator: "system" }), false);
    assert.equal(isUserInitiatedMessage({ role: "user" }), false);
    assert.equal(isUserInitiatedMessage({ role: "assistant", initiator: "user" }), false);
    assert.equal(isUserInitiatedMessage({ role: "assistant" }), false);
  });
});

describe("formatSentAt", () => {
  it("formats same-day timestamps as time only", () => {
    const now = new Date(2026, 7, 17, 15, 30);
    const ts = new Date(2026, 7, 17, 9, 5).getTime();
    assert.equal(formatSentAt(ts, now, "en-US"), "9:05 AM");
  });

  it("formats previous-day timestamps with Yesterday prefix", () => {
    const now = new Date(2026, 7, 17, 1, 10);
    const ts = new Date(2026, 7, 16, 23, 45).getTime();
    assert.equal(formatSentAt(ts, now, "en-US"), "Yesterday 11:45 PM");
  });

  it("handles month boundaries for Yesterday", () => {
    const now = new Date(2026, 2, 1, 10, 0);
    const ts = new Date(2026, 1, 28, 22, 15).getTime();
    assert.equal(formatSentAt(ts, now, "en-US"), "Yesterday 10:15 PM");
  });

  it("handles year boundaries for Yesterday", () => {
    const now = new Date(2026, 0, 1, 0, 30);
    const ts = new Date(2025, 11, 31, 23, 59).getTime();
    assert.equal(formatSentAt(ts, now, "en-US"), "Yesterday 11:59 PM");
  });

  it("handles spring-forward and fall-back calendar-day comparisons", () => {
    // Uses local calendar arithmetic rather than fixed 86_400_000ms subtraction.
    const springNow = new Date(2026, 2, 9, 12, 0);
    const springYesterday = new Date(2026, 2, 8, 12, 0).getTime();
    assert.equal(formatSentAt(springYesterday, springNow, "en-US"), "Yesterday 12:00 PM");

    const fallNow = new Date(2026, 10, 2, 12, 0);
    const fallYesterday = new Date(2026, 10, 1, 12, 0).getTime();
    assert.equal(formatSentAt(fallYesterday, fallNow, "en-US"), "Yesterday 12:00 PM");
  });

  it("formats older timestamps in the same year without year", () => {
    const now = new Date(2026, 7, 17, 15, 30);
    const ts = new Date(2026, 7, 12, 12, 43).getTime();
    assert.equal(formatSentAt(ts, now, "en-US"), "Aug 12, 12:43 PM");
  });

  it("formats timestamps from a prior year with year", () => {
    const now = new Date(2026, 7, 17, 15, 30);
    const ts = new Date(2025, 7, 12, 12, 43).getTime();
    assert.equal(formatSentAt(ts, now, "en-US"), "Aug 12, 2025, 12:43 PM");
  });

  it("returns empty string for invalid timestamps", () => {
    const now = new Date(2026, 7, 17, 15, 30);
    assert.equal(formatSentAt(Number.NaN, now, "en-US"), "");
    assert.equal(formatSentAt(Number.POSITIVE_INFINITY, now, "en-US"), "");
    assert.equal(formatSentAt(Number.NEGATIVE_INFINITY, now, "en-US"), "");
  });
});

describe("formatSentAtTitle / formatSentAtIso / startOfLocalDay", () => {
  it("formats hover tooltip with Sent prefix", () => {
    const ts = new Date(2026, 7, 12, 12, 43).getTime();
    const title = formatSentAtTitle(ts, "en-US");
    assert.ok(title.startsWith("Sent "), `expected "Sent " prefix, got ${title}`);
    assert.ok(title.includes("Aug 12, 2026"));
    assert.ok(title.includes("12:43 PM"));
    assert.equal(formatSentAtTitle(Number.NaN, "en-US"), "");
  });

  it("formats ISO datetime string safely", () => {
    const ts = Date.UTC(2026, 7, 12, 12, 43, 0);
    assert.equal(formatSentAtIso(ts), "2026-08-12T12:43:00.000Z");
    assert.equal(formatSentAtIso(Number.NaN), undefined);
  });

  it("truncates dates to local midnight", () => {
    const d = new Date(2026, 7, 17, 23, 59, 59, 999);
    const midnight = new Date(startOfLocalDay(d));
    assert.equal(midnight.getFullYear(), 2026);
    assert.equal(midnight.getMonth(), 7);
    assert.equal(midnight.getDate(), 17);
    assert.equal(midnight.getHours(), 0);
    assert.equal(midnight.getMinutes(), 0);
    assert.equal(midnight.getSeconds(), 0);
    assert.equal(midnight.getMilliseconds(), 0);
  });
});
