document.addEventListener("DOMContentLoaded", () => {
  const characters = document.getElementById("characters");
  const generates = document.getElementById("generates");
  const lower = document.getElementById("lower");
  const upper = document.getElementById("uuper");
  const number = document.getElementById("number");
  const symbol = document.getElementById("symbol");
  const output = document.getElementById("generated-passwords");
  const copyButton = document.querySelector(".copy-btn");

  const charSets = {
    lower: "abcdefghijklmnopqrstuvwxyz",
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    number: "0123456789",
    symbol: "!@#$%^&*()_+-=[]{}<>?"
  };
  
  function generatePassword(length) {
    let chars = "";
    if (lower.checked) chars += charSets.lower;
    if (upper.checked) chars += charSets.upper;
    if (number.checked) chars += charSets.number;
    if (symbol.checked) chars += charSets.symbol;

    if (!chars) {
      alert("文字種を1つ以上選択してください。");
      return null;
    }

    const values = new Uint32Array(length);
    crypto.getRandomValues(values);

    return Array.from(values, value =>
      chars[value % chars.length]
    ).join("");
  }

  function generatePasswords() {
    const length = Math.max(
      1,
      Math.min(256, Number(characters.value) || 16)
    );
    const count = Math.max(
      1,
      Math.min(100, Number(generates.value) || 1)
    );
    output.innerHTML = "";

    for (let i = 0; i < count; i++) {
      const password = generatePassword(length);
      if (password === null) return;
      const item = document.createElement("p");
      item.textContent = password;
      item.className = "generated-password";
      output.appendChild(item);
    }
  }

  copyButton.addEventListener("click", async () => {
    const passwords = Array.from(
      output.querySelectorAll(".generated-password")
    ).map(item => item.textContent);
    if (passwords.length === 0) {
      alert("先にパスワードを生成してください。");
      return;
    }
    try {
      await navigator.clipboard.writeText(
        passwords.join("\n")
      );
      copyButton.textContent = "コピーしました！";
      setTimeout(() => {
        copyButton.textContent = "コピー";
      }, 1500);

    } catch (error) {
      alert("コピーできませんでした。");
    }
  });

  characters.addEventListener("input", generatePasswords);
  generates.addEventListener("input", generatePasswords);
  [lower, upper, number, symbol].forEach(checkbox => {
    checkbox.addEventListener("change", generatePasswords);
  });

  generatePasswords();
});
