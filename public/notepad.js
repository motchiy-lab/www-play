document.addEventListener('DOMContentLoaded', () => {
  const notepadsContainer = document.getElementById('notepads');
  const addBtn = document.getElementById('add-btn');
  const template = document.getElementById('notepad-template');

  const STORAGE_KEY = 'NotepadData';

  const saveNotes = () => {
    const textareas = notepadsContainer.querySelectorAll('textarea[name="notes[]"]');
    const notes = Array.from(textareas).map(textarea => textarea.value);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  };
  const downloadTextFile = (text, index) => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const now = new Date();
    const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    
    a.href = url;
    a.download = `memo_${index + 1}_${dateStr}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const addNotepad = (initialText = '') => {
    const clone = template.content.cloneNode(true);
    const wrapper = clone.querySelector('.textarea-notepad');
    const textarea = clone.querySelector('textarea');
    const removeBtn = clone.querySelector('.remove-btn');

    const footerBar = document.createElement('div');
    footerBar.className = 'notepad-footer';
    footerBar.style.display = 'flex';
    footerBar.style.justifyContent = 'space-between';
    footerBar.style.alignItems = 'center';
    footerBar.style.marginTop = '6px';
    footerBar.style.gap = '8px';
    const charCount = document.createElement('span');
    charCount.className = 'char-count';
    charCount.style.fontSize = '0.85em';
    charCount.style.opacity = '0.8';

    const updateCharCount = () => {
      const length = Array.from(textarea.value).length;
      charCount.textContent = `${length.toLocaleString()} 文字`;
    };

    const downloadBtn = document.createElement('button');
    downloadBtn.type = 'button';
    downloadBtn.className = 'download-btn';
    downloadBtn.textContent = '保存 (.txt)';
    downloadBtn.addEventListener('click', () => {
      const allWrappers = Array.from(notepadsContainer.querySelectorAll('.textarea-notepad'));
      const currentIndex = allWrappers.indexOf(wrapper);
      downloadTextFile(textarea.value, currentIndex !== -1 ? currentIndex : 0);
    });

    const actionGroup = document.createElement('div');
    actionGroup.className = 'notepad-actions';
    actionGroup.style.display = 'flex';
    actionGroup.style.gap = '8px';
    actionGroup.appendChild(downloadBtn);
    actionGroup.appendChild(removeBtn);
    footerBar.appendChild(charCount);
    footerBar.appendChild(actionGroup);
    wrapper.appendChild(footerBar);
    
    textarea.value = initialText;
    updateCharCount();

    textarea.addEventListener('input', () => {
      saveNotes();
      updateCharCount();
    });

    removeBtn.addEventListener('click', () => {
      if (textarea.value.trim().length > 0) {
        const isConfirmed = window.confirm('メモを削除しますか？\n（この操作は取り消せません）');
        if (!isConfirmed) return;
      }

      wrapper.remove();
      saveNotes();

      if (notepadsContainer.children.length === 0) {
        addNotepad();
      }
    });

    notepadsContainer.appendChild(clone);
  };

  const loadNotes = () => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const notes = JSON.parse(savedData);
        if (Array.isArray(notes) && notes.length > 0) {
          notes.forEach(note => addNotepad(note));
          return;
        }
      } catch (e) {
        console.error('メモの読み込みに失敗しました:', e);
      }
    }
    addNotepad();
  };

  addBtn.addEventListener('click', () => {
    addNotepad();
    saveNotes();
  });

  loadNotes();
});
