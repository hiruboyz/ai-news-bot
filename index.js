const TelegramBot = require("node-telegram-bot-api");

const TOKEN = "8716836493:AAFJN9G0IiGbD4RYdMDp2CPbwlDMNskfWh8";

const bot = new TelegramBot(TOKEN, { polling: true });

// ============================
// 📰 AI NEWS DATA
// ============================
const NEWS = [
  { emoji: "🤖", title: "OpenAI Launches GPT-5", source: "The Verge", time: "1h ago", summary: "New model scores 95% on medical licensing exams and writes full apps from scratch." },
  { emoji: "🧠", title: "Google DeepMind AlphaFold 3", source: "Nature", time: "3h ago", summary: "New protein folding model solves structures 10x faster than its predecessor." },
  { emoji: "💼", title: "Microsoft Copilot Restructuring", source: "Bloomberg", time: "5h ago", summary: "Tech giant announces AI-driven restructuring across support and finance teams." },
  { emoji: "🔒", title: "EU AI Act Enforcement Begins", source: "Reuters", time: "1d ago", summary: "First fines issued under new regulation targeting high-risk AI systems." },
  { emoji: "🌐", title: "Meta AI Expands Globally", source: "TechCrunch", time: "2h ago", summary: "Meta's AI assistant now available in 50+ countries with multilingual support." },
  { emoji: "🔬", title: "AI Detects Cancer Earlier Than Doctors", source: "BBC", time: "6h ago", summary: "New study shows AI model detects early-stage cancer with 94% accuracy." },
];

function formatNews() {
  let msg = `🤖 *Latest AI News*\n\n`;
  NEWS.forEach((a) => {
    msg += `${a.emoji} *${a.title}*\n`;
    msg += `📰 ${a.source}  ·  🕐 ${a.time}\n`;
    msg += `${a.summary}\n\n`;
  });
  return msg;
}

function getMenuKeyboard() {
  return {
    inline_keyboard: [
      [{ text: "🔄 Refresh News", callback_data: "refresh" }],
      [{ text: "🔥 Latest", callback_data: "latest" }, { text: "📊 Top Stories", callback_data: "top" }],
    ],
  };
}

// ============================
// 🚀 /start COMMAND
// ============================
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const firstName = msg.from.first_name || "there";

  bot.sendMessage(
    chatId,
    `🤖 *Welcome to AI News Bot, ${firstName}!*\n\n` +
    `Stay updated with the latest in Artificial Intelligence.\n\n` +
    `✅ *What you'll get:*\n` +
    `• Latest AI research & breakthroughs\n` +
    `• Big Tech AI updates\n` +
    `• AI policy & regulation news\n`,
    { parse_mode: "Markdown" }
  );

  setTimeout(() => {
    bot.sendMessage(chatId, formatNews(), {
      parse_mode: "Markdown",
      reply_markup: getMenuKeyboard(),
    });
  }, 800);
});

// ============================
// 📋 /news COMMAND
// ============================
bot.onText(/\/news/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, formatNews(), {
    parse_mode: "Markdown",
    reply_markup: getMenuKeyboard(),
  });
});

// ============================
// 📋 /help COMMAND
// ============================
bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(
    chatId,
    `ℹ️ *AI News Bot Help*\n\n` +
    `*Commands:*\n` +
    `/start \\- Welcome \\+ latest news\n` +
    `/news \\- Show latest AI news\n` +
    `/help \\- Show this help\n`,
    { parse_mode: "MarkdownV2" }
  );
});

// ============================
// 🔘 BUTTON CALLBACKS
// ============================
bot.on("callback_query", (query) => {
  const chatId = query.message.chat.id;
  bot.answerCallbackQuery(query.id);

  if (query.data === "refresh" || query.data === "latest" || query.data === "top") {
    bot.sendMessage(chatId, formatNews(), {
      parse_mode: "Markdown",
      reply_markup: getMenuKeyboard(),
    });
  }
});

// ============================
// 💬 FREE TEXT
// ============================
bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;
  if (!text || text.startsWith("/")) return;
  bot.sendMessage(chatId, `🤖 Type /news to see the latest AI news!`, { parse_mode: "Markdown" });
});

console.log("✅ AI News Bot is running...");
