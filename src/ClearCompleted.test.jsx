import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TodoApp from "./TodoApp";

const newTodoInput = () => screen.getByPlaceholderText("할 일을 입력하고 Enter");
const clearButton = () => screen.getByRole("button", { name: "완료한 항목 지우기" });

const itemTexts = () =>
  screen.queryAllByRole("listitem").map((li) => li.textContent.replace("✕", ""));

// Todo 5개 (완료 2: "장보기", "청소" / 미완료 3: "빨래", "운동", "독서")
async function setupFiveTodos(user) {
  const view = render(<TodoApp />);
  for (const text of ["장보기", "빨래", "청소", "운동", "독서"]) {
    await user.type(newTodoInput(), `${text}{Enter}`);
  }
  await user.click(screen.getByRole("checkbox", { name: "장보기 완료" }));
  await user.click(screen.getByRole("checkbox", { name: "청소 완료" }));
  return view;
}

describe("완료한 항목 한 번에 지우기", () => {
  test("완료 2개, 미완료 3개에서 버튼을 누르면 완료한 항목만 사라지고 나머지 순서는 그대로다", async () => {
    const user = userEvent.setup();
    await setupFiveTodos(user);

    await user.click(clearButton());

    expect(itemTexts()).toEqual(["독서", "운동", "빨래"]);
  });

  test("완료한 항목이 없으면 버튼이 비활성화된다", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);
    await user.type(newTodoInput(), "빨래{Enter}");

    expect(clearButton()).toBeDisabled();

    // 하나를 완료하면 활성화되고, 지우고 나면 다시 비활성화
    await user.click(screen.getByRole("checkbox", { name: "빨래 완료" }));
    expect(clearButton()).toBeEnabled();
    await user.click(clearButton());
    expect(clearButton()).toBeDisabled();
  });

  test("'완료' 탭에서 지우면 목록이 비고, '전체' 탭에는 미완료 항목만 남는다", async () => {
    const user = userEvent.setup();
    await setupFiveTodos(user);
    await user.click(screen.getByRole("tab", { name: "완료" }));

    await user.click(clearButton());

    expect(itemTexts()).toEqual([]);
    expect(screen.getByText("할 일이 없습니다.")).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: "전체" }));
    expect(itemTexts()).toEqual(["독서", "운동", "빨래"]);
  });

  test("지운 결과는 새로고침 후에도 유지된다", async () => {
    const user = userEvent.setup();
    const { unmount } = await setupFiveTodos(user);
    await user.click(clearButton());

    unmount();
    render(<TodoApp />);

    expect(itemTexts()).toEqual(["독서", "운동", "빨래"]);
  });
});
