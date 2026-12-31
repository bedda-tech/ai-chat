import assert from "node:assert/strict";
import test from "node:test";
import { decideSubmit } from "./chat-send-queue";

test("decideSubmit queues while streaming and never drops text", () => {
  assert.equal(decideSubmit("ready", "hi"), "send");
  assert.equal(decideSubmit("streaming", "hi"), "queue");
  assert.equal(decideSubmit("submitted", "hi"), "queue");
  assert.equal(decideSubmit("error", "hi"), "send");
  assert.equal(decideSubmit("streaming", "   "), "ignore");
  assert.equal(decideSubmit("ready", ""), "ignore");
});
