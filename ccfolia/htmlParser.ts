type StructuredLog = {
  color: string | null;
  tab: string;
  character: string;
  message: string;
};

// input: html 形式のログ
// output: 構造化されたログ
export const parseHtmlLog = (html: string): StructuredLog[] => {
  const parser = new DOMParser();

  const doc = parser.parseFromString(html, "text/html");
  const logElements = Array.from(doc.querySelectorAll("body > p"));

  const logs = logElements.map((el) => {
    const spanElements = Array.from(el.getElementsByTagName("span"));
    const textContents = spanElements.map((el) => el.innerText);
    if (textContents.length < 3) {
      throw new Error("Invalid log format");
    }
    const [tab, character, message] = textContents;
    // color:#012345; -> #012345
    const color = el.getAttribute("style")?.slice(6, -1) ?? null;

    return { color, tab: tab.trim(), character, message: message.trim() };
  });

  return logs;
};

export const formatHtmlLog = (logs: StructuredLog[]) => {
  const formattedLogs = logs
    .map(
      ({ color, tab, character, message }) =>
        `<p style="color:${color ?? "888888"}">
  <span>${tab}</span>
  <span>${character}</span> :
  <span>${message}</span>
</p>`,
    )
    .join("\n\n");

  const html = `<!DOCTYPE html>
<html lang="ja">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="X-UA-Compatible" content="ie=edge" />
    <title>ccfolia - logs</title>
  </head>
  <body>
    


${formattedLogs}

  </body>
</html>`;

  return html;
};
