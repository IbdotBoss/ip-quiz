// Reads a JSON list of LaTeX strings on stdin, writes a JSON list of KaTeX HTML strings.
const katex = require("katex");
let s = "";
process.stdin.on("data", d => s += d).on("end", () =>
  process.stdout.write(JSON.stringify(JSON.parse(s).map(t => katex.renderToString(t, { displayMode: true, output: "html", throwOnError: true })))));
