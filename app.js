const STORAGE_KEY = "todos";

const input = document.getElementById("new-todo");
const list = document.getElementById("todo-list");
const emptyMsg = document.getElementById("empty");

// 요구사항 5: localStorage에 저장해 새로고침 후에도 유지
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

let todos = load();

function render() {
  list.innerHTML = "";
  for (const todo of todos) {
    list.appendChild(createItem(todo));
  }
  emptyMsg.hidden = todos.length > 0;
}

function createItem(todo) {
  const li = document.createElement("li");
  li.className = "todo-item" + (todo.completed ? " completed" : "");

  // 요구사항 2: 체크박스로 완료 표시 (+ 취소선은 CSS .completed)
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;
  checkbox.addEventListener("change", () => {
    todo.completed = checkbox.checked;
    save();
    render();
  });

  const text = document.createElement("span");
  text.className = "text";
  text.textContent = todo.text;
  // 요구사항 4: 더블클릭하면 그 자리에서 수정
  text.addEventListener("dblclick", () => startEdit(li, text, todo));

  // 요구사항 3: 삭제 버튼
  const del = document.createElement("button");
  del.className = "delete";
  del.type = "button";
  del.textContent = "✕";
  del.setAttribute("aria-label", "삭제");
  del.addEventListener("click", () => {
    todos = todos.filter((t) => t.id !== todo.id);
    save();
    render();
  });

  li.append(checkbox, text, del);
  return li;
}

function startEdit(li, textEl, todo) {
  const editor = document.createElement("input");
  editor.type = "text";
  editor.className = "edit";
  editor.value = todo.text;

  let done = false;
  const finish = (commit) => {
    if (done) return;
    done = true;
    const value = editor.value.trim();
    if (commit && value) {
      todo.text = value;
      save();
    }
    render();
  };

  editor.addEventListener("keydown", (e) => {
    if (e.isComposing) return; // 한글 조합 중 Enter 무시
    if (e.key === "Enter") finish(true);
    if (e.key === "Escape") finish(false);
  });
  editor.addEventListener("blur", () => finish(true));

  li.replaceChild(editor, textEl);
  editor.focus();
  editor.select();
}

// 요구사항 1: Enter로 목록 맨 위에 추가
input.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || e.isComposing) return;
  const text = input.value.trim();
  if (!text) return;
  todos.unshift({ id: Date.now() + Math.random(), text, completed: false });
  input.value = "";
  save();
  render();
});

render();
