import { groupByWithCount } from "../day_01/utils.ts";
import { readInput } from "../utils.ts";

const input = await readInput("lines");

const program = input[0].split("");

const waypoints = ["r", "o", "y", "g", "b", "v"];

const counted = groupByWithCount(program);

const rCount = counted.find(([key]) => key === "r")?.[1] ?? 0;

const newProgram = Array.from({ length: rCount }, () => "r");

for (let i = waypoints.length - 1; i > 0; i--) {
	const key = waypoints[i];
	const count = counted.find(([k]) => k === key)?.[1] ?? 0;
	newProgram.push(...Array.from({ length: count }, () => key));
}

let position = 0;
let distance = 0;

for (const p in newProgram) {
	const nextMoveIndex = waypoints.indexOf(newProgram[p]);

	if (nextMoveIndex <= position) {
		distance += waypoints.length;
	}

	distance += nextMoveIndex - position;
	position = nextMoveIndex;
}

console.log(distance);
