
const BOT_NAME = "MS PROJECT V1";

function welcomeMessage(name) {
  return `Welcome ${name}! Welcome to ${BOT_NAME}.`;
}

function autoReply(message) {
  const text = message.toLowerCase();

  if (text.includes("hello")) {
    return "Hello! Welcome to the group.";
  }

  if (text.includes("hi")) {
    return "Hi! How are you?";
  }

  if (text.includes("good morning")) {
    return "Good morning! Have a nice day.";
  }

  return null;
}

module.exports = {
  welcomeMessage,
  autoReply
};
