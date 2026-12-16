import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";
// toHaveTextContent, toBeChecked, toHaveStyle 같은 DOM 전용 matcher 추가
import "@testing-library/jest-dom/vitest";

// 테스트끼리 화면과 저장된 목록이 섞이지 않도록 매번 정리
afterEach(() => {
  cleanup();
  localStorage.clear();
});
