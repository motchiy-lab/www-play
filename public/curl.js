document.addEventListener("DOMContentLoaded", () => {
  const urlInput = document.getElementById("curl-url");
  const copyBtn = document.getElementById("copy");
  const flagCheckboxes = document.querySelectorAll(".curl-flag");
  const argCheckboxes = document.querySelectorAll(".curl-arg");
  const output = document.getElementById("c-out");
  const shellRadios = document.querySelectorAll('input[name="shell-type"]');

    const escapeArg = (val, shell) => {
      if (/^[a-zA-Z0-9._:/@-]+$/.test(val)) {
        return val;
      }

      if (shell === "cmd") {
        return `"${val.replace(/"/g, '\\"')}"`;
      }
      return `'${val.replace(/'/g, "'\\''")}'`;
    };

  
  const formatPayload = (text) => {
    try {
      return JSON.stringify(JSON.parse(text));
    } catch {
      return text.replace(/\r?\n/g, "");
    }
  };
  
  const appendOption = (parts, opt, field, shell) => {
    const raw = field.value.trim() || field.placeholder;
    if (!raw) return;
  
    if (field.tagName === "TEXTAREA" && opt !== "--data" && opt !== "--data-raw" && opt !== "--data-urlencode") {
      raw.split(/\r?\n/).map(s => s.trim()).filter(Boolean)
        .forEach(line => parts.push(`${opt} ${escapeArg(line, shell)}`));
    } else {
      const val = ((opt === "--data") || (opt === "--data-raw") || (opt === "--data-urlencode")) ? formatPayload(raw) : raw;
      parts.push(`${opt} ${escapeArg(val, shell)}`);
    }
  };

  const updateCommand = () => {
    const shell = document.querySelector('input[name="shell-type"]:checked')?.value || "bash";
    const parts = ["curl"];
  
    flagCheckboxes.forEach((cb) => {
      if (cb.checked) {
        parts.push(cb.dataset.flag);
      }
    });
  
    argCheckboxes.forEach((cb) => {
      if (cb.checked) {
        const box = cb.closest(".option-item");
        const field = box ? box.querySelector('input[type="text"], textarea') : null;
        if (field) appendOption(parts, cb.dataset.arg, field, shell);
      }
    });
  
    const url = urlInput.value.trim() || urlInput.placeholder;
    if (url) {
      parts.push(escapeArg(url, shell));
    }
  
    output.value = parts.join(" ");
  };

  urlInput.addEventListener("input", updateCommand);
  copyBtn.addEventListener("click", () => { navigator.clipboard.writeText(output.value); });
  flagCheckboxes.forEach((cb) => cb.addEventListener("change", updateCommand));
  argCheckboxes.forEach((cb) => {
    cb.addEventListener("change", updateCommand);
    const box = cb.closest(".option-item");
    const field = box ? box.querySelector('input[type="text"], textarea') : null;
    if (field) field.addEventListener("input", updateCommand);
  });
  shellRadios.forEach(r => r.addEventListener("change", updateCommand));

  updateCommand();
});
