import type { SystemMessageParser } from ".";

// match[1]: 振ったダイスの数
// match[2]: 目標値
// match[3]: ダイス結果
// match[4]: 成功数
// match[5]: 評価
const emokloreRegex =
  /\((\d+)DM<=(\d+)\) ＞ \[([0-9, ]+)\] ＞ (-?[0-9]+) ＞ (?:成功数(?:-?[0-9]+) )?(.+?)!?$/;

export const emokloreParser: SystemMessageParser = (message) => {
  const match = message.match(emokloreRegex);
  if (match === null) return null;

  const target = Number.parseInt(match[2], 10);
  const results = match[3].split(", ").map((result) =>
    Number.parseInt(result, 10)
  );
  const evaluation = match[5];

  return { evaluation, results, target };
};
