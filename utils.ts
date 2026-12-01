import { readFile } from "node:fs/promises";

async function readInput(type: "lines"): Promise<string[]>;
async function readInput(type: "matrix"): Promise<string[][]>;
async function readInput(type: "lines" | "matrix") {
  const file = await readFile("input.txt", "utf8");

  const lines = file.split("/\r?\n/");

  if (type === "lines") {
    return lines;
  }

  const matrix = lines.map((l) => [...l]);

  return matrix;
}

function printInput(input: string[] | string[][]) {
  if (Array.isArray(input[0])) {
    const matrix = input as string[][];
    for (const row of matrix) {
      console.log(row.join(""));
    }
  } else {
    const lines = input as string[];
    for (const line of lines) {
      console.log(line);
    }
  }
}

export { readInput, printInput };
