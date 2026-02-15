import type { System } from "../";
import { CoC6thParser } from "./cthulhu6th";
import { CoC7thParser } from "./cthulhu7th";
import { emokloreParser } from "./emoklore";
import { shinobigamiParser } from "./shinobigami";

export type SystemMessageParserResult = {
  // ダイス結果の文字列 (例: 成功)
  evaluation: string;
  // ダイス結果の数値 (例: [38])
  results: number[];
  // 目標値
  target: number;
};

export type SystemMessageParser = (
  message: string,
) => SystemMessageParserResult | null;

export const systems: Record<System, { id: System; name: string }> = {
  emoklore: { id: "emoklore", name: "エモクロアTRPG" },
  CoC6th: { id: "CoC6th", name: "クトゥルフ神話TRPG" },
  CoC7th: { id: "CoC7th", name: "新クトゥルフ神話TRPG" },
  shinobigami: { id: "shinobigami", name: "シノビガミ" },
};

export const parsers: Record<System, SystemMessageParser> = {
  emoklore: emokloreParser,
  CoC6th: CoC6thParser,
  CoC7th: CoC7thParser,
  shinobigami: shinobigamiParser,
};

export const parseMessage = (system: System, message: string) =>
  parsers[system](message);
