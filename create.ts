import fs from "node:fs";
import path from "node:path";

const files = ["index.ts", "input.txt"];
for (let i = 0; i < 15; i++) {
  const dirName = `day_${(i + 1).toString().padStart(2, "0")}`;
  fs.mkdir(dirName, { recursive: true }, (err) => {
    if (err) {
      console.error("Error creating directory:", err);
      throw err;
    }

    console.log("Directory created successfully!");

    for (const name of files) {
      const filePath = path.join(dirName, name);
      fs.writeFile(filePath, "", (err) => {
        if (err) {
          console.error("Error creating file:", err);
        } else {
          console.log(`File ${name} created successfully in ${dirName}!`);
        }
      });
    }
  });
}
