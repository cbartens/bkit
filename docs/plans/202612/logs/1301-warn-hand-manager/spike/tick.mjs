// Throwaway: the teammate's "work". Waits 8 s, then logs one step with the time.
// usage: node tick.mjs <label> <log>
import fs from "node:fs";
setTimeout(() => {
  fs.appendFileSync(process.argv[3], `${new Date().toISOString().slice(11, 19)} ${process.argv[2]}\n`);
  console.log("ok");
}, 8000);
