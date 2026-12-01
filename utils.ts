import { readFile } from "node:fs/promises";

async function readInput(type: "lines", test?: boolean): Promise<string[]>;
async function readInput(type: "matrix", test?: boolean): Promise<string[][]>;
async function readInput(type: "lines" | "matrix", test?: boolean) {
	const file = await readFile(test ? "test.txt" : "input.txt", "utf8");

	const lines = file.split("\r\n");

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

		return;
	}

	const lines = input as string[];
	for (const line of lines) {
		console.log(line);
	}
}

export { printInput, readInput };
