import assert from "node:assert/strict";
import { test } from "node:test";
import { isAllowedGithubUserId } from "../convex/allowedGithubUsers.ts";

test("allows an id on the list, with spaces around entries", () => {
  assert.equal(isAllowedGithubUserId(222, "111, 222 ,333"), true);
});
test("accepts the id as a string too", () => {
  assert.equal(isAllowedGithubUserId("111", "111"), true);
});
test("rejects an id that is not listed", () => {
  assert.equal(isAllowedGithubUserId(999, "111,222"), false);
});
test("does not match part of a longer id", () => {
  assert.equal(isAllowedGithubUserId(11, "111"), false);
});
test("fails fast when the list is empty", () => {
  assert.throws(() => isAllowedGithubUserId(111, " , "), /has no ids/);
});
