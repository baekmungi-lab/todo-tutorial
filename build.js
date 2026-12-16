// 배포용 빌드: index.html에서 시작해 JSX와 Tailwind CSS를 변환하고 dist/에 저장한다.
// bun 개발 서버는 실행할 때마다 변환하지만, Vercel 같은 정적 호스팅은 변환된 파일이 있어야 한다.
import { rm } from "node:fs/promises";
import tailwind from "bun-plugin-tailwind";

await rm("dist", { recursive: true, force: true });

const result = await Bun.build({
  entrypoints: ["./index.html"],
  outdir: "./dist",
  minify: true,
  plugins: [tailwind],
});

if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

for (const output of result.outputs) console.log(`  ${output.kind}: ${output.path}`);
console.log("빌드 완료: dist/");
