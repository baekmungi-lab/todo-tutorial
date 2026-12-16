# 내 할 일 (todo-tutorial)

React 19 + Tailwind CSS 4 + shadcn/ui로 만든 할 일 관리 앱입니다. 런타임·번들러·패키지 매니저는 [Bun](https://bun.sh)을 사용합니다.

## 준비물

- [Bun](https://bun.sh) 1.x (Node.js·npm은 필요하지 않습니다)
- Git

Bun이 없다면 먼저 설치합니다.

```powershell
# Windows
winget install Oven-sh.Bun
```

```bash
# macOS / Linux
curl -fsSL https://bun.sh/install | bash
```

설치 후 **터미널을 새로 열고** 확인합니다.

```bash
bun --version
```

## 설치

```bash
git clone https://github.com/baekmungi-lab/todo-tutorial.git
cd todo-tutorial
bun install
```

## 실행

```bash
bun run dev
```

브라우저에서 <http://localhost:3000> 을 엽니다. 파일을 저장하면 화면이 자동으로 갱신됩니다. 종료는 `Ctrl+C`입니다.

3000번 포트가 이미 쓰이고 있다면 다른 포트로 실행합니다.

```bash
bun --port 3001 index.html
```

## 테스트

```bash
bun run test
```

Vitest가 `src/*.test.jsx` 테스트를 한 번 실행하고 끝납니다.

## 배포용 빌드

```bash
bun run build
```

결과물은 `dist/`에 만들어집니다. Vercel 설정(`vercel.json`)은 같은 명령(`bun install`, `bun run build`)과 `dist/` 폴더를 사용합니다.

## 폴더 구성

| 경로 | 설명 |
| --- | --- |
| `index.html` | 앱의 진입점 |
| `src/` | React 컴포넌트(`TodoApp.jsx` 등)와 각 컴포넌트의 테스트(`*.test.jsx`) |
| `style.css` | Tailwind CSS 설정과 전역 스타일 |
| `test/` | 테스트 공통 설정(`setup.js`) |
| `build.js` | 배포용 빌드 스크립트 |
