document.addEventListener("DOMContentLoaded", () => {
  const generates = document.getElementById("generates");
  const hyphens = document.getElementById("hyphens");
  const uppercase = document.getElementById("uppercase");
  const output = document.getElementById("generated-guids");
  const generateButton = document.getElementById("generate-btn");
  const copyButton = document.querySelector(".copy-btn");

  function generateUUID() {
    let uuid;
    if (typeof crypto.randomUUID === "function") {
      uuid = crypto.randomUUID();
    } else {
      const bytes = new Uint8Array(16);
      crypto.getRandomValues(bytes);
      bytes[6] = (bytes[6] & 0x0f) | 0x40;
      bytes[8] = (bytes[8] & 0x3f) | 0x80;
      const hex = Array.from(bytes, byte =>
        byte.toString(16).padStart(2, "0")
      ).join("");
      uuid = [
        hex.slice(0, 8),
        hex.slice(8, 12),
        hex.slice(12, 16),
        hex.slice(16, 20),
        hex.slice(20, 32)
      ].join("-");
    }
    if (!hyphens.checked) {
      uuid = uuid.replace(/-/g, "");
    }
    if (uppercase.checked) {
      uuid = uuid.toUpperCase();
    }
    return uuid;
  }

  function generateGUIDs() {
    const count = Math.max(
      1,
      Math.min(100, Number(generates.value) || 1)
    );
    
    output.innerHTML = "";
    
    for (let i = 0; i < count; i++) {
      const guid = generateUUID();
      const item = document.createElement("p");
      item.className = "generated-guid";
      item.textContent = guid;
      output.appendChild(item);
    }
  }
  generateButton.addEventListener("click", generateGUIDs);
  hyphens.addEventListener("change", generateGUIDs);
  uppercase.addEventListener("change", generateGUIDs);
  generates.addEventListener("change", generateGUIDs);

  copyButton.addEventListener("click", async () => {
    const guids = Array.from(
      output.querySelectorAll(".generated-guid")
    ).map(item => item.textContent);
    if (guids.length === 0) {
      alert("先にGUIDを生成してください。");
      return;
    }
    try {
      await navigator.clipboard.writeText(
        guids.join("\n")
      );
      copyButton.textContent = "コピーしました！";
      setTimeout(() => {
        copyButton.textContent = "コピー";
      }, 1500);
    } catch (error) {
      alert("コピーできませんでした。");
    }
  });
  generateGUIDs();
});
