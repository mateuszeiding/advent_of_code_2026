import { readInput } from "../utils.ts";
import { groupByWithCount } from "./utils.ts";

const input = await readInput("lines");

const groups: [string, number][] = groupByWithCount(input, "desc");

console.log(groups);
const result = +groups[0][0] * +groups[1][0] * +groups[2][0];

console.log(result);
