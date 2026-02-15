import { hash } from "./hash";
import { formatHtmlLog, parseHtmlLog } from "./htmlParser";
import { formatMessage } from "./messageFormatter";
import { parseMessage } from "./messageParser";

export type System = "emoklore" | "CoC7th" | "CoC6th" | "shinobigami";

export type AnonymizeOptions = {
  anonymizeCharacterName: boolean;
};

export const anonymize = (
  system: System,
  html: string,
  options: AnonymizeOptions,
) => {
  const logs = parseHtmlLog(html);
  if (logs.length === 0) {
    throw new Error("No logs detected");
  }

  const diceLogs = logs.filter(({ message }) => {
    const formatted = formatMessage(message);
    if (formatted.length === 0) return false;
    return formatted.some((m) => parseMessage(system, m) !== null);
  });

  if (diceLogs.length === 0) {
    throw new Error("No valid dice rolls found");
  }

  if (options.anonymizeCharacterName) {
    diceLogs.forEach((log) => {
      const anonymizedName = hash(log.character).toString(36).slice(0, 4);
      log.character = `匿名${anonymizedName}`;
    });
  }

  const output = formatHtmlLog(diceLogs);

  return output;
};
