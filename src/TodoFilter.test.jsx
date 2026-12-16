import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TodoApp from "./TodoApp";

const newTodoInput = () => screen.getByPlaceholderText("할 일을 입력하고 Enter");
const filterButton = (name) => screen.getByRole("button", { name });

const itemTexts = () =>
  screen.queryAllByRole("listitem").map((li) => li.textContent.replace("✕", ""));

// Todo 5개 (완료 2: "장보기", "청소" / 미완료 3: "빨래", "운동", "독서")
async function setupFiveTodos(user) {
  render(<TodoApp />);
  for (const text of ["장보기", "빨래", "청소", "운동", "독서"]) {
    await user.type(newTodoInput(), `${text}{Enter}`);
  }
  await user.click(screen.getByRole("checkbox", { name: "장보기 완료" }));
  await user.click(screen.getByRole("checkbox", { name: "청소 완료" }));
}

describe("전체 / 진행중 / 완료 필터", () => {
  test("1. Todo 5개(완료 2, 미완료 3)에서 '전체'를 선택하면 5개가 표시된다", async () => {
    const user = userEvent.setup();
    await setupFiveTodos(user);

    await user.click(filterButton("완료")); // 다른 필터를 거쳤다가
    await user.click(filterButton("전체")); // 다시 '전체'로

    expect(itemTexts()).toEqual(["독서", "운동", "청소", "빨래", "장보기"]);
    expect(filterButton("전체")).toHaveAttribute("aria-pressed", "true");
  });

  test("2. 같은 상태에서 '진행중'을 선택하면 미완료 3개만 표시된다", async () => {
    const user = userEvent.setup();
    await setupFiveTodos(user);

    await user.click(filterButton("진행중"));

    expect(itemTexts()).toEqual(["독서", "운동", "빨래"]);
    expect(filterButton("진행중")).toHaveAttribute("aria-pressed", "true");
  });

  test("3. 같은 상태에서 '완료'를 선택하면 완료 2개만 표시된다", async () => {
    const user = userEvent.setup();
    await setupFiveTodos(user);

    await user.click(filterButton("완료"));

    expect(itemTexts()).toEqual(["청소", "장보기"]);
    expect(filterButton("완료")).toHaveAttribute("aria-pressed", "true");
  });

  test("4. '완료' 필터를 보는 중에 항목의 체크를 풀면 그 항목이 목록에서 사라진다", async () => {
    const user = userEvent.setup();
    await setupFiveTodos(user);
    await user.click(filterButton("완료"));

    await user.click(screen.getByRole("checkbox", { name: "청소 완료" }));

    expect(itemTexts()).toEqual(["장보기"]);
  });

  test("5. '완료' 필터를 보는 중에 새 Todo를 추가하면 필터가 '전체'로 바뀌고 새 항목이 보인다", async () => {
    const user = userEvent.setup();
    await setupFiveTodos(user);
    await user.click(filterButton("완료"));

    await user.type(newTodoInput(), "요리{Enter}");

    expect(filterButton("전체")).toHaveAttribute("aria-pressed", "true");
    expect(filterButton("완료")).toHaveAttribute("aria-pressed", "false");
    expect(itemTexts()).toEqual(["요리", "독서", "운동", "청소", "빨래", "장보기"]);
  });
});
