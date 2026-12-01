export const groupByWithCount = (
	input: string[],
	sort: "asc" | "desc" = "asc",
) =>
	[...Map.groupBy(input, (line) => line)]
		.map(([k, v]): [string, number] => [k, v.length])
		.sort((a: [string, number], b: [string, number]) =>
			sort === "asc" ? a[1] - b[1] : b[1] - a[1],
		);
