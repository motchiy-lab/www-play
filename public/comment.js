document.addEventListener("DOMContentLoaded", () => {
  const originalCodeEl = document.getElementById("original-code");
  const formattedCodeEl = document.getElementById("formatted-code");
  const copyBtn = document.getElementById("copy");
  const langRadios = document.querySelectorAll('input[name="lang-type"]');

  const regexMap = {
    c: /\/\*[\s\S]*?\*\/|\/\/.*/g,
    py: /#.*/g,
    html: /<!--[\s\S]*?-->/g,
    sql: /--.*/g,
    asm: /;.*/g,
    vb: /'.*/g,
    fort: /!.*/g,
  };

  function removeComments() {
    const code = originalCodeEl.value;
    const selectedLang = document.querySelector('input[name="lang-type"]:checked')?.value || "c";
    const regex = regexMap[selectedLang];

    if (!regex) {
      formattedCodeEl.value = code;
      return;
    }
    let result = code.replace(regex, "");

    result = result
      .split("\n")
      .map((line) => line.trimEnd())
      .filter((line, index, arr) => {
        const originalLine = code.split("\n")[index];
        return !(originalLine && originalLine.trim() !== "" && line === "");
      })
      .join("\n");

    formattedCodeEl.value = result;
  }
  originalCodeEl.addEventListener("input", removeComments);
  copyBtn.addEventListener("click", () => { navigator.clipboard.writeText(formattedCodeEl.value); });
  langRadios.forEach((radio) => {
    radio.addEventListener("change", removeComments);
  });
});
