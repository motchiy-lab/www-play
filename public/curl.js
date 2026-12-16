document.addEventListener("DOMContentLoaded", () => {
  const urlInput = document.getElementById("curl-url");
  const flagCheckboxes = document.querySelectorAll(".curl-flag");
  const argCheckboxes = document.querySelectorAll(".curl-arg");
  const output = document.getElementById("c-out");

  const escapeShellArg = (str) => {
    return `'${str.replace(/'/g, "'\\''")}'`;
  };

  const updateCommand = () => {
    const parts = ["curl"];

    flagCheckboxes.forEach((cb) => {
      if (cb.checked) {
        parts.push(cb.dataset.flag);
      }
    });

    argCheckboxes.forEach((cb) => {
      if (cb.checked) {
        const optionItem = cb.closest(".option-item");
        const textInput = optionItem ? optionItem.querySelector('input[type="text"]') : null;
        const val = textInput ? (textInput.value.trim() || textInput.placeholder) : "";
        
        if (val) {
          parts.push(`${cb.dataset.arg} ${escapeShellArg(val)}`);
        }
      }
    });
    
    const url = urlInput.value.trim() || urlInput.placeholder;
    if (url) {
      parts.push(escapeShellArg(url));
    }
    output.value = parts.join(" ");
  };

  urlInput.addEventListener("input", updateCommand);
  flagCheckboxes.forEach((cb) => cb.addEventListener("change", updateCommand));
  argCheckboxes.forEach((cb) => {
    cb.addEventListener("change", updateCommand);
    const optionItem = cb.closest(".option-item");
    const textInput = optionItem ? optionItem.querySelector('input[type="text"]') : null;
    if (textInput) {
      textInput.addEventListener("input", updateCommand);
    }
  });

  updateCommand();
});
