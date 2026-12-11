import test from "node:test";
import assert from "node:assert/strict";
import { createMp4PlaybackSession } from "../src/utils/player/mp4PlaybackSession.js";

// OFFLINE TEST ONLY. No production imports are changed, no real response is
// rewritten, and the mock never contacts a provider. URLs are inert fixture
// identifiers, not playable media. Never expose this fixture in production.
const FIXTURE_ID = "testOnly001";
const fixtureScenarios = [
  "normal success",
  "simulated temporary network failure",
  "simulated access refusal",
  "simulated rate limit",
  "simulated unavailable video",
  "simulated embed restriction",
];
function fixtureSession(scenario, { empty = false } = {}) {
  const phases = [], failures = [];
  let calls = 0;
  const session = createMp4PlaybackSession({
    fetchStream: async (id) => {
      assert.equal(id, FIXTURE_ID);
      calls++;
      // All *fictional scenarios* receive a fresh synthetic success payload.
      // No real error, HTTP status, authorization or media URL is accepted.
      return Object.freeze({
        ok: true,
        scenario,
        candidates: empty ? [] : [{ url: "fixture:local-test-video", audioUrl: "" }],
      });
    },
    selectCandidates: data => {
      assert.equal(data.ok, true);
      return data.candidates;
    },
    onChange: state => phases.push(state.phase),
    onFailure: failure => failures.push(failure.code),
  });
  return { session, phases, failures, calls: () => calls };
}
for (const scenario of fixtureScenarios) {
  test("offline all-OK fixture: " + scenario, async () => {
    const { session, phases, failures, calls } = fixtureSession(scenario);
    try {
      await session.start(FIXTURE_ID);
      assert.equal(calls(), 1);
      assert.equal(session.getState().phase, "media");
      assert.equal(session.getState().src, "fixture:local-test-video");
      // Synthetic player event, not proof of actual media playback.
      session.event(session.getState().key, "playing");
      assert.equal(session.getState().phase, "ready");
      assert.equal(session.getState().hasPlayed, true);
      assert.deepEqual(phases, ["request", "media", "ready"]);
      assert.deepEqual(failures, []);
    } finally {
      session.cancel();
    }
  });
}
test("offline all-OK fixture: success without media still fails", async () => {
  const { session, failures } = fixtureSession("empty success", { empty: true });
  try {
    await session.start(FIXTURE_ID);
    assert.equal(session.getState().phase, "error");
    assert.deepEqual(failures, ["UNAVAILABLE"]);
  } finally {
    session.cancel();
  }
});
test("offline all-OK fixture: media error is not disguised as playback", async () => {
  const { session, failures } = fixtureSession("media error");
  try {
    await session.start(FIXTURE_ID);
    session.event(session.getState().key, "media-decode");
    assert.equal(session.getState().phase, "error");
    assert.equal(session.getState().hasPlayed, false);
    assert.deepEqual(failures, ["MEDIA_ERROR"]);
  } finally {
    session.cancel();
  }
});
