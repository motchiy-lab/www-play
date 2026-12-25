
(() => {
  "use strict";

  const charactersInput = document.getElementById("characters");
  const generatesInput = document.getElementById("generates");

  const lowerCheckbox = document.getElementById("lower");
  const upperCheckbox = document.getElementById("uuper");
  const numberCheckbox = document.getElementById("number");
  const symbolCheckbox = document.getElementById("symbol");

  const output = document.getElementById("generated-passwords");
  const copyButton = document.querySelector(".copy-btn");

  if (
    !charactersInput ||
    !generatesInput ||
    !lowerCheckbox ||
    !upperCheckbox ||
    !numberCheckbox ||
    !symbolCheckbox ||
    !output ||
    !copyButton
  ) {
    console.error("Password generator: 必要なHTML要素が見つかりません。");
    return;
  }

  const CHARSETS = {
    lower: "abcdefghijklmnopqrstuvwxyz",
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    number: "0123456789",
    symbol: "!@#$%^&*()_+-=[]{};:,.<>?"
  };

  const DEFAULT_LENGTH = 16;
  const DEFAULT_COUNT = 1;

  let generatedPasswords = [];

  function secureRandomInt(max) {
    if (!window.crypto || !window.crypto.getRandomValues) {
      throw new Error("安全な乱数生成に対応していません。");
    }

    const range = 0x100000000;
    const limit = Math.floor(range / max) * max;

    const array = new Uint32Array(1);

    let value;

    do {
      window.crypto.getRandomValues(array);
      value = array[0];
    } while (value >= limit);

    return value % max;
  }

  function generatePassword(length, charset) {
    let password = "";

    for (let i = 0; i < length; i++) {
      const index = secureRandomInt(charset.length);
      password += charset[index];
    }

    return password;
  }

  function getCharset() {
    let charset = "";

    if (lowerCheckbox.checked) {
      charset += CHARSETS.lower;
    }

    if (upperCheckbox.checked) {
      charset += CHARSETS.upper;
    }

    if (numberCheckbox.checked) {
      charset += CHARSETS.number;
    }

    if (symbolCheckbox.checked) {
      charset += CHARSETS.symbol;
    }

    return charset;
  }

  function showMessage(message) {
    output.replaceChildren();

    const messageElement = document.createElement("p");
    messageElement.textContent = message;

    output.appendChild(messageElement);
  }

  function generate() {
    const length = Number(charactersInput.value || DEFAULT_LENGTH);
    const count = Number(generatesInput.value || DEFAULT_COUNT);

    const charset = getCharset();

    if (!Number.isInteger(length) || length < 1 || length > 256) {
      generatedPasswords = [];
      showMessage("文字数は1〜256の整数で指定してください。");
      return;
    }

    if (!Number.isInteger(count) || count < 1 || count > 100) {
      generatedPasswords = [];
      showMessage("生成数は1〜100の整数で指定してください。");
      return;
    }

    if (!charset.length) {
      generatedPasswords = [];
      showMessage("使用する文字種を1つ以上選択してください。");
      return;
    }

    try {
      generatedPasswords = [];

      for (let i = 0; i < count; i++) {
        generatedPasswords.push(
          generatePassword(length, charset)
        );
      }

      renderPasswords();

    } catch (error) {
      generatedPasswords = [];
      showMessage("パスワードを生成できませんでした。");
      console.error(error);
    }
  }

  function renderPasswords() {
    output.replaceChildren();

    generatedPasswords.forEach((password, index) => {
      const item = document.createElement("div");
      item.className = "generated-password-item";

      const label = document.createElement("span");
      label.textContent = `No.${index + 1}`;

      const value = document.createElement("code");
      value.textContent = password;

      item.appendChild(label);
      item.appendChild(value);

      output.appendChild(item);
    });
  }

  async function copyPasswords() {
    if (generatedPasswords.length === 0) {
      alert("コピーできるパスワードがありません。");
      return;
    }

    const text = generatedPasswords.join("\n");

    try {
      await navigator.clipboard.writeText(text);
      alert("パスワードをコピーしました！");
    } catch (error) {
      const textarea = document.createElement("textarea");

      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";

      document.body.appendChild(textarea);
      textarea.select();
      const success = document.execCommand("copy");

      textarea.remove();

      if (success) {
        alert("パスワードをコピーしました！");
      } else {
        alert("コピーに失敗しました。");
      }
    }
  }

  [
    charactersInput,
    generatesInput,
    lowerCheckbox,
    upperCheckbox,
    numberCheckbox,
    symbolCheckbox
  ].forEach(element => {
    element.addEventListener("input", generate);
    element.addEventListener("change", generate);
  });
  copyButton.addEventListener("click", copyPasswords);
  if (!charactersInput.value) {
    charactersInput.value = DEFAULT_LENGTH;
  }
  if (!generatesInput.value) {
    generatesInput.value = DEFAULT_COUNT;
  }
  generate();
})();
