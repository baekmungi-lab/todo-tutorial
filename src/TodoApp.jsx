import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const STORAGE_KEY = "todos";

const FILTERS = [
  { key: "all", label: "전체", match: () => true },
  { key: "active", label: "진행중", match: (t) => !t.completed },
  { key: "completed", label: "완료", match: (t) => t.completed },
];

// 요구사항 5: localStorage에 저장해 새로고침 후에도 유지 (서버 저장 없음)
function loadTodos() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function TodoApp() {
  const [todos, setTodos] = useState(loadTodos);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  const visibleTodos = todos.filter(FILTERS.find((f) => f.key === filter).match);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // 요구사항 1: Enter로 목록 맨 위에 추가
  const handleNewKeyDown = (e) => {
    if (e.key !== "Enter" || e.nativeEvent.isComposing) return; // 한글 조합 중 Enter 무시
    const value = text.trim();
    if (!value) return;
    setTodos((prev) => [
      { id: crypto.randomUUID(), text: value, completed: false },
      ...prev,
    ]);
    setText("");
    setFilter("all"); // 새 항목이 바로 보이도록 '전체'로 전환
  };

  const toggle = (id) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  const remove = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));

  const hasCompleted = todos.some((t) => t.completed);
  const clearCompleted = () => setTodos((prev) => prev.filter((t) => !t.completed));

  const rename = (id, value) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text: value } : t)));

  return (
    <main className="app">
      <h1>오늘의 할 일</h1>
      <input
        className="new-todo"
        type="text"
        placeholder="할 일을 입력하고 Enter"
        autoComplete="off"
        autoFocus
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleNewKeyDown}
      />
      {/* 필터: shadcn Tabs. 선택된 탭의 패널(TabsContent)만 그려집니다 */}
      <Tabs value={filter} onValueChange={(value) => setFilter(value)} className="mt-3">
        <TabsList aria-label="필터" className="w-full">
          {FILTERS.map((f) => (
            <TabsTrigger key={f.key} value={f.key}>
              {f.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {FILTERS.map((f) => (
          <TabsContent key={f.key} value={f.key}>
            {visibleTodos.length > 0 ? (
              <ul className="todo-list">
                {visibleTodos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={() => toggle(todo.id)}
                    onDelete={() => remove(todo.id)}
                    onRename={(value) => rename(todo.id, value)}
                  />
                ))}
              </ul>
            ) : (
              <p className="empty">할 일이 없습니다.</p>
            )}
          </TabsContent>
        ))}
      </Tabs>
      {/* 어느 탭에서든 완료한 항목을 한 번에 지움. 완료한 항목이 없으면 비활성화 */}
      <div className="mt-3 flex justify-end">
        <Button variant="outline" size="sm" disabled={!hasCompleted} onClick={clearCompleted}>
          완료한 항목 지우기
        </Button>
      </div>
      <a className="guide-link" href="#/guide">
        사용법 안내
      </a>
    </main>
  );
}

function TodoItem({ todo, onToggle, onDelete, onRename }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const finished = useRef(false);

  const startEdit = () => {
    finished.current = false;
    setDraft(todo.text);
    setEditing(true);
  };

  // Enter·blur는 저장, Escape는 취소. 빈 값이면 원래 글 유지
  const finish = (commit) => {
    if (finished.current) return;
    finished.current = true;
    const value = draft.trim();
    if (commit && value) onRename(value);
    setEditing(false);
  };

  return (
    <li className={"todo-item" + (todo.completed ? " completed" : "")}>
      {/* 요구사항 2: 체크박스로 완료 표시 (취소선은 CSS .completed) */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={onToggle}
        aria-label={`${todo.text} 완료`}
      />
      {editing ? (
        <input
          className="edit"
          type="text"
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onFocus={(e) => e.target.select()}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Enter") finish(true);
            if (e.key === "Escape") finish(false);
          }}
          onBlur={() => finish(true)}
        />
      ) : (
        // 요구사항 4: 더블클릭하면 그 자리에서 수정
        <span
          className="text"
          style={{ textDecoration: todo.completed ? "line-through" : "none" }}
          onDoubleClick={startEdit}
        >
          {todo.text}
        </span>
      )}
      {/* 요구사항 3: 삭제 버튼 */}
      <button className="delete" type="button" aria-label="삭제" onClick={onDelete}>
        ✕
      </button>
    </li>
  );
}
