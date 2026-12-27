import fs from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = fs.readdirSync(inputDir).find((name) => name.endsWith(".in"));
const text = fs.readFileSync(inputDir + "/" + file, "utf8");
const lines = text.split("\n");
if (lines.at(-1) === "") lines.pop();
const output = lines.map((line) => [...line].reverse().join("") + "\n").join("");
fs.writeFileSync(outputDir + "/" + file.slice(0, -3) + ".out", output);
