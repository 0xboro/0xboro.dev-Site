const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const DEV = path.join(__dirname, "dev");
const PROD = path.join(__dirname, "prod");

// Ensure prod directory exists
if (!fs.existsSync(PROD)) fs.mkdirSync(PROD);

const run = (cmd) => execSync(cmd, { stdio: "inherit" });

console.log("Minifying JS...");
run(`npx terser "${path.join(DEV, "script.js")}" -o "${path.join(PROD, "script.js")}" --compress --mangle`);

console.log("Minifying CSS...");
run(`npx cleancss -o "${path.join(PROD, "styles.css")}" "${path.join(DEV, "styles.css")}"`);

console.log("Minifying HTML...");
run(
  `npx html-minifier-terser` +
    ` --collapse-whitespace` +
    ` --remove-comments` +
    ` --minify-css true` +
    ` --minify-js true` +
    ` -o "${path.join(PROD, "index.html")}"` +
    ` "${path.join(DEV, "index.html")}"`
);

console.log("Build complete -> /prod");
