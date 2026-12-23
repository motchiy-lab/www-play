document.addEventListener('DOMContentLoaded', () => {
  const notepadsContainer = document.getElementById('notepads');
  const addBtn = document.getElementById('add-btn');
  const template = document.getElementById('notepad-template');
  const STORAGE_KEY = 'notepadData';
  
  const saveNotes = () => {
    const textareas = notepadsContainer.querySelectorAll('textarea[name="notes[]"]');
    const notes = Array.from(textareas).map(textarea => textarea.value);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  };
  const addNotepad = (initialText = '') => {
    const clone = template.content.cloneNode(true);
    const wrapper = clone.querySelector('.textarea-notepad');
    const textarea = clone.querySelector('textarea');
    const removeBtn = clone.querySelector('.remove-btn');
    textarea.value = initialText;
    textarea.addEventListener('input', saveNotes);
    removeBtn.addEventListener('click', () => {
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
        console.error('メモの読み込みに失敗しました: ', e);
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
