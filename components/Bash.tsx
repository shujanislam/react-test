import hljs from "highlight.js";
import CopyIcon from "./CopyIcon";

export interface BashBlockProps {
  bashString: string;
  onCopy: (text: string) => void;
}

export default function CreateBashBlock({ bashString, onCopy }: BashBlockProps) {
  const highlighted = hljs.highlight(bashString, { language: "bash" }).value;

  return (
    <div className="bash-block flex justify-center items-center py-5">
      <div className="w-full max-w-3xl bg-[#0a0a0a] border border-neutral-800 rounded-xl shadow-lg overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-8 py-2 bg-[#0a0a0a] relative">
          <span className="text-[11px] text-gray-500 font-mono">bash</span>

          <button
            className="copy-btn text-gray-400 hover:text-gray-200 transition-opacity"
            onClick={(e) => {
              const wrapper = e.currentTarget.closest(".bash-block");
              if (!wrapper) return;

              const copiedEl = wrapper.querySelector(".copied-status") as HTMLElement;
              const copyBtn = wrapper.querySelector(".copy-btn") as HTMLElement;

              onCopy(bashString);

              // Toggle UI
              if (copyBtn) copyBtn.style.display = "none";
              if (copiedEl) copiedEl.style.display = "block";

              setTimeout(() => {
                if (copiedEl) copiedEl.style.display = "none";
                if (copyBtn) copyBtn.style.display = "block";
              }, 3000);
            }}
          >
            <CopyIcon />
          </button>

          <p
            className="copied-status text-sm"
            style={{
              display: "none",
              position: "absolute",
              right: "32px",
            }}
          >
            Copied!
          </p>
        </div>

        {/* Body */}
        <pre className="px-5 py-4 text-[13px] leading-relaxed font-mono overflow-x-auto">
          <code dangerouslySetInnerHTML={{ __html: highlighted }} />
        </pre>
      </div>
    </div>
  );
}
