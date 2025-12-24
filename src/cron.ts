import cron from "node-cron";
import { getQuoteOfTheDay } from "./quote";
import { sendLineMessage } from "./line";

export function startCron() {
  cron.schedule("0 9 * * *", async () => {
    const quote = await getQuoteOfTheDay();
    await sendLineMessage(`💡 Quote of the Day\n\n${quote}`);
  });
}
