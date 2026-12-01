import { readInput } from "../utils.ts";

const input = await readInput("lines");

const groups: [string, number][] = [...Map.groupBy(input, (line) => line)]
	.map(([k, v]): [string, number] => [k, v.length])
	.sort((a: [string, number], b: [string, number]) => b[1] - a[1]);

console.log(groups);
const result = +groups[0][0] * +groups[1][0] * +groups[2][0];

console.log(result);
