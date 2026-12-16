import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import TodoApp from "./TodoApp";
import Guide from "./Guide";

// 주소의 해시(#/guide)로 화면을 고르는 간단한 라우팅. 정적 호스팅에서도 그대로 동작한다.
const isGuide = () => window.location.hash === "#/guide";

function App() {
  const [guide, setGuide] = useState(isGuide);

  useEffect(() => {
    const onHashChange = () => setGuide(isGuide());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return guide ? <Guide /> : <TodoApp />;
}

createRoot(document.getElementById("root")).render(<App />);
