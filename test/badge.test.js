import assert from "node:assert/strict";
import { test } from "node:test";
import { badge, badgeMarkdown, parts } from "../index.js";

const id = "0255cf83-94c8-4c67-b06f-71b852209fdf";

test("one card, one picture, one link", () => {
  assert.equal(badge(id), `<a href="https://whattrack.io/card/${id}" rel="nofollow"><img src="https://whattrack.io/card/badge/${id}.svg" width="360" height="80" alt="UK card price on WhatTrack" loading="lazy"></a>`);
  assert.equal(badgeMarkdown(id, { finish: "holo", name: "Gholdengo [142]" }), `[![Gholdengo \\[142\\]: UK price on WhatTrack](https://whattrack.io/card/badge/${id}.svg?p=holo)](https://whattrack.io/card/${id})`);
});
test("light", () => {
  assert.ok(parts(id, { theme: "light" }).image.endsWith(".svg?theme=light"));
  assert.ok(badge(id, { finish: "holo", theme: "light" }).includes(".svg?p=holo&#38;theme=light"));
  assert.ok(parts(id, { theme: "dark" }).image.endsWith(".svg"));
});
test("a graded print", () => assert.ok(parts(id, { finish: "reverse_holo", grader: "PSA", grade: "10" }).image.endsWith("?p=reverse_holo-PSA-10")));
test("nothing slips into the page", () => {
  assert.ok(!badge(id, { name: '"><script>' }).includes("<script>"));
  assert.ok(!badge(id, { finish: '"><b>' }).includes("<b>"));
  for (const bad of [undefined, "", "pikachu", `${id}"`, "../x"]) assert.throws(() => badge(bad), /id of a card/);
  assert.throws(() => badge(id, { grade: "10" }), /finish, grader and grade/);
});
