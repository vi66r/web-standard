import { expect, test } from "vitest";
import { notes, readNotes } from "../src/features/notes/notes.server";

test("offline sample", async () => expect(await readNotes({})).toHaveLength(2));
test("partial config fails closed", async () => {
  await expect(
    readNotes({ SUPABASE_URL: "https://example.org" }),
  ).rejects.toThrow("Incomplete");
});
test("only public fields cross the boundary", () => {
  const row = { id: 1, title: "Hello", body: "World" };
  expect(notes.parse([{ ...row, internal: true }])).toEqual([row]);
  expect(notes.safeParse([{ ...row, title: " " }]).success).toBe(false);
});
