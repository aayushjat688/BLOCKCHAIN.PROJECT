const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const srcPath = path.join(rootDir, "node_modules", "ethers", "dist", "ethers.umd.min.js");
const destDir = path.join(rootDir, "frontend", "vendor");
const destPath = path.join(destDir, "ethers.umd.min.js");

if (!fs.existsSync(srcPath)) {
  console.warn("[setup:vendor] ethers.umd.min.js not found yet. Run npm install first.");
  process.exit(0);
}

fs.mkdirSync(destDir, { recursive: true });
fs.copyFileSync(srcPath, destPath);
console.log(`[setup:vendor] Copied ethers.umd.min.js -> ${path.relative(rootDir, destPath)}`);
