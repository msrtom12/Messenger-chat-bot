
const ADMIN_COMMANDS = {
  admin: {
    description: "Show admin commands",
    execute: () =>
      "Admin Commands:\n!admin\n!ban\n!kick\n!mute\n!unmute"
  },

  ban: {
    description: "Ban command placeholder",
    execute: () => "Ban requires authorized group moderation integration."
  },

  kick: {
    description: "Kick command placeholder",
    execute: () => "Kick requires authorized group moderation integration."
  },

  mute: {
    description: "Mute command placeholder",
    execute: () => "Mute requires authorized group moderation integration."
  },

  unmute: {
    description: "Unmute command placeholder",
    execute: () => "Unmute requires authorized group moderation integration."
  }
};

function runAdminCommand(message) {
  const input = message.trim();

  if (!input.startsWith("!")) return null;

  const [name] = input.slice(1).split(/\s+/);
  const command = ADMIN_COMMANDS[name.toLowerCase()];

  if (!command) return null;

  return command.execute();
}

module.exports = { runAdminCommand, ADMIN_COMMANDS };
