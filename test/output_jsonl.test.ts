import { describe, expect, it } from "vitest";
import { writeOutput } from "../src/shared/output";

describe("writeOutput jsonl", () => {
  it("streams a top-level array as jsonl", () => {
    const chunks: string[] = [];
    const stdout = {
      write: (chunk: string) => {
        chunks.push(chunk);
        return true;
      },
    } as unknown as NodeJS.WritableStream;

    writeOutput({ format: "jsonl", pretty: false }, [{ a: 1 }, { a: 2 }], {
      stdout,
    });

    expect(chunks).toEqual([
      JSON.stringify({ a: 1 }) + "\n",
      JSON.stringify({ a: 2 }) + "\n",
    ]);
  });

  it("unwraps {tweets:[...], cursor:...} into meta + typed items", () => {
    const stdout = {
      write: (chunk: string) => {
        chunks.push(chunk);
        return true;
      },
    } as unknown as NodeJS.WritableStream;

    const chunks: string[] = [];
    writeOutput(
      { format: "jsonl", pretty: false },
      { tweets: [{ id: 1 }, { id: 2 }], next_cursor: "abc" },
      { stdout }
    );
    expect(chunks).toEqual([
      JSON.stringify({ next_cursor: "abc" }) + "\n",
      JSON.stringify({ __type: "tweet", id: 1 }) + "\n",
      JSON.stringify({ __type: "tweet", id: 2 }) + "\n",
    ]);
  });
});
