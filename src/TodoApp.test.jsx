import { describe, test, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TodoApp from "./TodoApp";

// 새 Todo 입력창 (수정 중에는 입력창이 하나 더 생기므로 placeholder로 찾습니다)
const newTodoInput = () => screen.getByPlaceholderText("할 일을 입력하고 Enter");

async function addTodo(user, text) {
  await user.type(newTodoInput(), `${text}{Enter}`);
}

const itemTexts = () =>
  screen.queryAllByRole("listitem").map((li) => li.textContent.replace("✕", ""));

describe("Todo 앱 성공 기준", () => {
  test('1. "장보기"를 입력하고 Enter를 누르면 목록 맨 위에 추가된다', async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    await addTodo(user, "빨래"); // 먼저 하나를 넣어 두어야 "맨 위"를 확인할 수 있습니다
    await addTodo(user, "장보기");

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent("장보기");
    expect(newTodoInput()).toHaveValue(""); // 추가 후 입력창은 비워짐
  });

  test('2. "장보기"의 체크박스를 클릭하면 완료로 표시되고 취소선이 그어진다', async () => {
    const user = userEvent.setup();
    render(<TodoApp />);
    await addTodo(user, "장보기");

    const checkbox = screen.getByRole("checkbox", { name: "장보기 완료" });
    expect(checkbox).not.toBeChecked();
    expect(screen.getByText("장보기")).not.toHaveStyle("text-decoration: line-through");

    await user.click(checkbox);

    expect(checkbox).toBeChecked();
    expect(screen.getByText("장보기")).toHaveStyle("text-decoration: line-through");
  });

  test("3. 항목을 하나 더 추가하고 그 항목의 삭제 버튼을 누르면 그 항목만 사라진다", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);
    await addTodo(user, "장보기");
    await addTodo(user, "빨래");

    const laundry = screen.getByText("빨래").closest("li");
    await user.click(within(laundry).getByRole("button", { name: "삭제" }));

    expect(screen.queryByText("빨래")).not.toBeInTheDocument();
    expect(itemTexts()).toEqual(["장보기"]);
  });

  test('4. "장보기"를 더블클릭해 "우유 사기"로 고치면 그 자리에서 바뀐다', async () => {
    const user = userEvent.setup();
    render(<TodoApp />);
    await addTodo(user, "빨래");
    await addTodo(user, "장보기"); // 맨 위
    await addTodo(user, "청소"); // 이제 "장보기"는 두 번째

    const item = screen.getByText("장보기").closest("li");
    await user.dblClick(screen.getByText("장보기"));

    // 같은 항목 안에 수정 입력창이 나타남
    const editor = within(item).getByDisplayValue("장보기");
    await user.clear(editor);
    await user.type(editor, "우유 사기{Enter}");

    expect(within(item).getByText("우유 사기")).toBeInTheDocument();
    expect(within(item).queryByRole("textbox")).not.toBeInTheDocument();
    expect(itemTexts()).toEqual(["청소", "우유 사기", "빨래"]); // 순서 그대로
  });

  test("5. 페이지를 새로고침해도 목록과 완료 표시가 그대로 남아 있다", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<TodoApp />);
    await addTodo(user, "빨래");
    await addTodo(user, "장보기");
    await user.click(screen.getByRole("checkbox", { name: "장보기 완료" }));

    // 새로고침: 화면을 완전히 내리고 처음부터 다시 띄웁니다 (localStorage는 남아 있음)
    unmount();
    render(<TodoApp />);

    expect(itemTexts()).toEqual(["장보기", "빨래"]);
    expect(screen.getByRole("checkbox", { name: "장보기 완료" })).toBeChecked();
    expect(screen.getByText("장보기")).toHaveStyle("text-decoration: line-through");
    expect(screen.getByRole("checkbox", { name: "빨래 완료" })).not.toBeChecked();
  });
});
