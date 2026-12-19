import Link from "next/link";
import ResultDisplay from "./ResultDisplay";

const noop = () => {};

// 서버 컴포넌트 + CSS 토글(radio :checked)이라 빌드 때 정적 HTML로 생성된다. JS는 합격 폭죽에만 쓰인다.
export default function ResultPreview() {
  return (
    <div className="group">
      <input type="radio" name="preview" id="preview-pass" defaultChecked className="sr-only" />
      <input type="radio" name="preview" id="preview-fail" className="sr-only" />

      <div className="fixed top-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3">
        <span className="text-sm text-[#848C95]">
          예시 화면입니다. 실제 결과가 아닙니다.
        </span>
        <div className="flex rounded-2xl bg-white/10 p-1 text-sm font-medium">
          <label
            htmlFor="preview-pass"
            className="cursor-pointer rounded-xl px-4 py-2 group-has-[#preview-pass:checked]:bg-white group-has-[#preview-pass:checked]:text-black"
          >
            합격 화면
          </label>
          <label
            htmlFor="preview-fail"
            className="cursor-pointer rounded-xl px-4 py-2 group-has-[#preview-fail:checked]:bg-white group-has-[#preview-fail:checked]:text-black"
          >
            불합격 화면
          </label>
        </div>
      </div>

      {/* userData가 없으면 ResultPass/Fail이 예시 이름 "홍길동"을 보여준다 */}
      <div className="hidden group-has-[#preview-pass:checked]:block">
        <ResultDisplay state="pass" userData={null} error={null} onRetry={noop} onReset={noop} />
      </div>
      <div className="hidden group-has-[#preview-fail:checked]:block">
        <ResultDisplay state="fail" userData={null} error={null} onRetry={noop} onReset={noop} />
      </div>

      <Link
        href="/result"
        className="fixed bottom-8 left-1/2 z-20 -translate-x-1/2 text-sm text-[#848C95] underline"
      >
        결과 조회로 돌아가기
      </Link>
    </div>
  );
}
