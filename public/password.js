(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);

  const characters = $("characters");
  const generates = $("generates");

  const lower = $("lower");
  const upper = $("uuper");
  const number = $("number");
  const symbol = $("symbol");

  const output = $("generated-passwords");
  const generateButton = $("generate-btn");
  const copyButton = document.querySelector(".copy-btn");

  const charset = {
    lower: "abcdefghijklmnopqrstuvwxyz",
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    number: "0123456789",
    symbol: "!@#$%^&*()_+-=[]{};:,.<>?"
  };

  let passwords = [];

  function randomInt(max) {
    const range = 0x100000000;
    const limit = Math.floor(range / max) * max;
    const array = new Uint32Array(1);

    do {
      crypto.getRandomValues(array);
    } while (array[0] >= limit);

    return array[0] % max;
  }

  function createPassword(length, chars) {
    let result = "";

    for (let i = 0; i < length; i++) {
      result += chars[randomInt(chars.length)];
    }

    return result;
  }

  function getCharset() {
    let chars = "";

    if (lower.checked) chars += charset.lower;
    if (upper.checked) chars += charset.upper;
    if (number.checked) chars += charset.number;
    if (symbol.checked) chars += charset.symbol;

    return chars;
  }

  function showMessage(message) {
    output.replaceChildren();

    const p = document.createElement("p");
    p.textContent = message;

    output.appendChild(p);
  }

  function renderPasswords() {
    output.replaceChildren();

    passwords.forEach((password, index) => {
      const item = document.createElement("div");
      item.className = "generated-password-item";

      const label = document.createElement("span");
      label.textContent = `No.${index + 1}`;

      const value = document.createElement("code");
      value.textContent = password;

      item.append(label, value);
      output.appendChild(item);
    });
  }

  function generatePasswords() {
    const length = Number(characters.value || 16);
    const count = Number(generates.value || 1);

    const chars = getCharset();

    if (!Number.isInteger(length) || length < 1 || length > 256) {
      passwords = [];
      showMessage("文字数は1〜256で指定してください。");
      return;
    }

    if (!Number.isInteger(count) || count < 1 || count > 100) {
      passwords = [];
      showMessage("生成数は1〜100で指定してください。");
      return;
    }

    if (!chars.length) {
      passwords = [];
      showMessage("文字種を1つ以上選択してください。");
      return;
    }

    try {
      passwords = [];

      for (let i = 0; i < count; i++) {
        passwords.push(createPassword(length, chars));
      }

      renderPasswords();

    } catch (error) {
      passwords = [];
      showMessage("生成に失敗しました。");
      console.error(error);
    }
  }

  generateButton.addEventListener("click", generatePasswords);

  copyButton.addEventListener("click", async () => {
    if (!passwords.length) {
      alert("先にパスワードを生成してください。");
      return;
    }

    const text = passwords.join("\n");

    try {
      await navigator.clipboard.writeText(text);
      alert("コピーしました！");
    } catch (error) {
      const textarea = document.createElement("textarea");
      textarea.value = text;

      document.body.appendChild(textarea);
      textarea.select();

      const success = document.execCommand("copy");
      textarea.remove();

      alert(success ? "コピーしました！" : "コピーに失敗しました。");
    }
  });

  generatePasswords();

})();
