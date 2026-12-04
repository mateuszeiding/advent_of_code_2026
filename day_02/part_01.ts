import { readInput } from "../utils.ts";

const input = await readInput("lines");

const program = input[0].split("");

const waypoints = ["r", "o", "y", "g", "b", "v"];

let position = 0;
let distance = 0;

for (const p in program) {
	const nextMoveIndex = waypoints.indexOf(program[p]);

	if (nextMoveIndex <= position) {
		distance += waypoints.length;
	}

	distance += nextMoveIndex - position;
	position = nextMoveIndex;
}

console.log(distance);
