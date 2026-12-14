
const readline = require("readline");

const BOT_NAME = "SHAHADAT STYLE BOT";
const PREFIX = "!";

function handleCommand(message) {
  const text = message.trim();

  if (!text.startsWith(PREFIX)) {
    return "Command er age ! dite hobe.";
  }

  const [command] = text.slice(1).split(/\s+/);

  switch (command.toLowerCase()) {
    case "help":
      return `
╔════ BOT MENU ════╗
!help
!ping
!info
!owner
!prefix
╚══════════════════╝`;

    case "ping":
      return "Pong! Bot is running.";

    case "info":
      return `${BOT_NAME} | Version 1.0.0`;

    case "owner":
      return "Owner: Your Name";

    case "prefix":
      return `Current prefix: ${PREFIX}`;

    default:
      return "Unknown command. Type !help";
  }
}

console.log("================================");
console.log(`  ${BOT_NAME}`);
console.log("  Status: ONLINE");
console.log("================================");
console.log("Type !help to see commands.");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.on("line", (message) => {
  console.log(handleCommand(message));
});
      
