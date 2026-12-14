
const { runCommand } = require("./commands");

const BOT_NAME = "MS PROJECT V1";

console.log("================================");
console.log(BOT_NAME);
console.log("Status: READY");
console.log("================================");

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.on("line", (message) => {
  const response = runCommand(message);

  if (response) {
    console.log(response);
  }
});
