document.addEventListener("DOMContentLoaded", () => {
  const urlInput = document.getElementById("curl-url");
  const flagCheckboxes = document.querySelectorAll(".curl-flag");
  const argCheckboxes = document.querySelectorAll(".curl-arg");
  const output = document.getElementById("c-out");

  const escapeShellArg = (str) => {
    return `'${str.replace(/'/g, "'\\''")}'`;
  };
  
  const appendOption = (parts, opt, field) => {
    const raw = field.value.trim() || field.placeholder;
    if (!raw) return;

    if (field.tagName === "TEXTAREA" && opt !== "-d") {
      raw.split(/\r?\n/).map(s => s.trim()).filter(Boolean)
         .forEach(line => parts.push(`${opt} ${escapeShellArg(line)}`));
    } else {
      parts.push(`${opt} ${escapeShellArg(raw)}`);
    }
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
        const box = cb.closest(".option-item");
        const field = box ? box.querySelector('input[type="text"], textarea') : null;
        if (field) appendOption(parts, cb.dataset.arg, field);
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
    const box = cb.closest(".option-item");
    const field = box ? box.querySelector('input[type="text"], textarea') : null;
    if (field) field.addEventListener("input", updateCommand);
  });

  updateCommand();
});
