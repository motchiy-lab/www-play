
document.addEventListener("DOMContentLoaded", () => {
  const charactersInput = document.getElementById("characters");
  const generatesInput = document.getElementById("generates");

  const lowerInput = document.getElementById("lower");
  const upperInput = document.getElementById("uuper");
  const numberInput = document.getElementById("number");
  const symbolInput = document.getElementById("symbol");

  const generateButton = document.querySelector(".gen-btn");
  const copyButton = document.querySelector(".copy-btn");
  const output = document.getElementById("generated-passwords");

  if (
    !charactersInput ||
    !generatesInput ||
    !generateButton ||
    !copyButton ||
    !output
  ) {
    console.error("Password generator: 必要なHTML要素が見つかりません。");
    return;
  }

  const charSets = {
    lower: "abcdefghijklmnopqrstuvwxyz",
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    number: "0123456789",
    symbol: "!@#$%^&*()-_=+[]{};:,.?"
  };

  let generatedPasswords = [];

  // 暗号学的に安全な乱数を取得
  function secureRandom(max) {
    const range = 0x100000000;
    const limit = range - (range % max);
    const array = new Uint32Array(1);

    do {
      crypto.getRandomValues(array);
    } while (array[0] >= limit);

    return array[0] % max;
  }

  // 配列をランダムに並び替える
  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = secureRandom(i + 1);
      [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
  }

  // パスワードを生成
  function generatePassword(length, selectedSets) {
    const pool = selectedSets.join("");
    const password = [];

    // 選択された文字種を最低1文字ずつ含める
    for (const set of selectedSets) {
      password.push(set[secureRandom(set.length)]);
    }

    // 残りの文字をランダムに追加
    while (password.length < length) {
      password.push(pool[secureRandom(pool.length)]);
    }

    return shuffle(password).join("");
  }

  // 生成ボタン
  generateButton.addEventListener("click", () => {
    const length = Number(charactersInput.value);
    const count = Number(generatesInput.value);

    const selectedSets = [];

    if (lowerInput?.checked) selectedSets.push(charSets.lower);
    if (upperInput?.checked) selectedSets.push(charSets.upper);
    if (numberInput?.checked) selectedSets.push(charSets.number);
    if (symbolInput?.checked) selectedSets.push(charSets.symbol);

    // 入力チェック
    if (!Number.isInteger(length) || length < 1 || length > 128) {
      alert("文字数は1〜128文字で指定してください。");
      return;
    }

    if (!Number.isInteger(count) || count < 1 || count > 50) {
      alert("生成数は1〜50個で指定してください。");
      return;
    }

    if (selectedSets.length === 0) {
      alert("使用する文字種を1つ以上選択してください。");
      return;
    }

    if (length < selectedSets.length) {
      alert("文字数は選択した文字種の数以上にしてください。");
      return;
    }

    if (!window.crypto?.getRandomValues) {
      alert("安全な乱数生成に対応したブラウザが必要です。");
      return;
    }

    try {
      generatedPasswords = [];

      for (let i = 0; i < count; i++) {
        generatedPasswords.push(
          generatePassword(length, selectedSets)
        );
      }

      // 表示内容を更新
      output.replaceChildren();

      generatedPasswords.forEach((password, index) => {
        const item = document.createElement("div");
        item.className = "generated-password";

        const label = document.createElement("span");
        label.textContent = `パスワード ${index + 1}: `;

        const value = document.createElement("code");
        value.textContent = password;

        item.append(label, value);
        output.appendChild(item);
      });

    } catch (error) {
      console.error(error);
      alert("パスワードの生成に失敗しました。");
    }
  });

  // すべてコピー
  copyButton.addEventListener("click", async () => {
    if (generatedPasswords.length === 0) {
      alert("先にパスワードを生成してください。");
      return;
    }

    const text = generatedPasswords.join("\n");

    try {
      await navigator.clipboard.writeText(text);
      alert("すべてのパスワードをコピーしました！");
    } catch (error) {
      console.error(error);
      alert("コピーできませんでした。HTTPS環境でお試しください。");
    }
  });

});
