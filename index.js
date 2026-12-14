
const { runCommand } = require("./commands");
const { welcomeMessage, autoReply } = require("./events");
const readline = require("readline");

const BOT_NAME = "MS PROJECT V1";

console.log("================================");
console.log(BOT_NAME);
console.log("Status: READY");
console.log("================================");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.on("line", (message) => {
  const response = runCommand(message);

  if (response) {
    console.log(response);
  } else {
    const reply = autoReply(message);

    if (reply) {
      console.log(reply);
    }
  }
});
