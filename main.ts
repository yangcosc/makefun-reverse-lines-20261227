import fs from "node:fs";

const { MAKEFUN_INPUT_DIR: inputDir = "/input", MAKEFUN_OUTPUT_DIR: outputDir = "/output" } = process.env;
const file = fs.readdirSync(inputDir)[0];
const text = fs.readFileSync(inputDir + "/" + file, "utf8");
const lines = text.split("\n");
if (lines.at(-1) === "") lines.pop();
const output = lines.map((line) => [...line].reverse().join("") + "\n").join("");
fs.writeFileSync(outputDir + "/" + file.slice(0, -3) + ".out", output);
