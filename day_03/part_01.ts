import { readInput } from "../utils.ts";

const input = await readInput("matrix");

let squresCount = 0;

for (let row = 0; row < input.length; row++) {
	for (let cell = 0; cell < input[row].length; cell++) {
		if (input[row][cell] === ".") {
			continue;
		}

		for (let otherCell = cell + 1; otherCell < input[row].length; otherCell++) {
			if (input[row][otherCell] === ".") {
				continue;
			}

			const distance = otherCell - cell;

			const thirdVertex = input[row + distance]?.[cell];
			const fourthVertex = input[row + distance]?.[otherCell];

			if (thirdVertex === "#" && fourthVertex === "#") {
				squresCount++;
			}
		}
	}
}

console.log(squresCount);
