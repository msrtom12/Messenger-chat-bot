
const PREFIX = "!";

const commands = {
  help: {
    description: "Show all commands",
    execute: () => "Available: !help, !ping, !info, !owner"
  },

  ping: {
    description: "Check bot status",
    execute: () => "Pong!"
  },

  info: {
    description: "Bot information",
    execute: () => "MS PROJECT V1 | Version 1.0.0"
  },

  owner: {
    description: "Show bot owner",
    execute: () => "Owner: Admin"
  }
};

function runCommand(message) {
  const input = message.trim();

  if (!input.startsWith(PREFIX)) return null;

  const name = input.slice(PREFIX.length)
    .trim()
    .split(/\s+/)[0]
    .toLowerCase();

  const command = commands[name];

  if (!command) return "Unknown command. Type !help";

  return command.execute();
}

module.exports = { runCommand, commands };
  
