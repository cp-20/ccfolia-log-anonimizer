import { anonymize } from "./ccfolia";
import { detectSystem } from "./ccfolia/detector";

const fileInput = document.getElementById("fileInput") as HTMLInputElement;
const anonymizeCharacterName = document.getElementById(
  "anonymizeCharacterName",
) as HTMLInputElement;
const processBtn = document.getElementById("processBtn") as HTMLButtonElement;
const errorMessage = document.getElementById(
  "errorMessage",
) as HTMLParagraphElement;

const setError = (message?: string) => {
  if (!message) {
    errorMessage.hidden = true;
    errorMessage.textContent = "";
    return;
  }

  errorMessage.textContent = message;
  errorMessage.hidden = false;
};

fileInput.addEventListener("change", () => {
  processBtn.disabled = !fileInput.files?.length;
  setError();
});

processBtn.addEventListener("click", async () => {
  const file = fileInput.files?.[0];
  if (!file) return;

  try {
    processBtn.disabled = true;
    setError();

    const text = await file.text();
    const system = detectSystem(text);
    const result = anonymize(system, text, {
      anonymizeCharacterName: anonymizeCharacterName.checked,
    });

    const blob = new Blob([result], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `anonymized-${file.name}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    fileInput.value = "";
    processBtn.disabled = true;
  } catch (error) {
    setError(
      error instanceof Error ? error.message : "不明なエラーが発生しました",
    );
    processBtn.disabled = false;
  }
});
