export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Simple status check endpoint
    if (url.pathname === "/status") {
      return new Response(
        JSON.stringify({ status: "OK", time: new Date().toISOString() }),
        { headers: { "Content-Type": "application/json" } }
      );
    }

    // Example: Telegram webhook handler
    if (url.pathname === "/webhook" && request.method === "POST") {
      const data = await request.json();

      // Only respond to text messages
      if (data.message && data.message.text) {
        const chatId = data.message.chat.id;
        const text = data.message.text;

        // Simple command handling
        let reply = "I am alive!";
        if (text === "/start") reply = "Welcome to the bot 🚀";
        if (text === "/status") reply = "Bot is running ✅";

        // Send reply to Telegram
        await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: chatId, text: reply })
        });
      }

      return new Response("OK");
    }

    return new Response("Not Found", { status: 404 });
  }
};{
