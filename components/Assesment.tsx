export interface AssessmentProps {
  header: string;
  description: string;
  inputId: string;
  func: string;
}

export default function CreateAssessmentBlock(
  header: string,
  description: string,
  inputId: string,
  func: string ) {
  const pillClass =
    "px-2 py-0.5 rounded text-xs font-semibold font-mono uppercase text-violet-400 border border-violet-700/40";

  return (
    <div className="flex justify-center items-center w-full">
      <div className="mb-6 mt-8 w-[80%] max-w-3xl border border-neutral-800 bg-black rounded-lg hover:border-neutral-700 transition-colors duration-200">

        {/* HEADER */}
        <div
          className="flex w-full items-center justify-between px-4 py-3 cursor-pointer select-none"
          onClick={(e) => {
            const root = e.currentTarget.parentElement!;
            const content = root.querySelector(".assessment-content") as HTMLElement;
            const icon = root.querySelector(".assessment-icon") as HTMLElement;

            content.classList.toggle("hidden");
            icon.classList.toggle("rotate-90");
          }}
        >
          <div className="flex items-center space-x-3">
            <span className={pillClass}>ASSESSMENT</span>

            <span className="font-mono text-gray-200 text-sm tracking-wide">
              {header}
            </span>
          </div>

          <svg
            className="assessment-icon h-4 w-4 text-gray-400 transition-transform duration-200"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>

        {/* CONTENT */}
        <div className="assessment-content hidden px-6 py-6 border-t border-neutral-800">

          {/* Description */}
          <p className="text-gray-400 mb-6">{description}</p>

          {/* FORM */}
          <form
            onSubmit={(e) => {
              e.preventDefault();

              const input = (e.target as HTMLFormElement).querySelector(
                `#${inputId}`
              ) as HTMLInputElement;

              const textfield = input.value;

              try {
                const run = new Function("textfield", func);
                const result = run(textfield);

                const res = document.getElementById(`${inputId}-id`);
                if (res) {
                  res.classList.remove("opacity-0");

                  if (result) {
                    res.textContent = "Success!";
                    res.classList.remove("text-red-500");
                    res.classList.add("text-green-500");
                  } else {
                    res.textContent = "Wrong!";
                    res.classList.remove("text-green-500");
                    res.classList.add("text-red-500");
                  }
                }
              } catch (err) {
                console.error("Assessment function error:", err);
              }
            }}
            className="space-y-4"
          >
            <input
              type="text"
              id={inputId}
              placeholder="Enter your answer..."
              className="w-full px-4 py-2 bg-black border border-neutral-700 rounded-md text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-600"
            />

            <button
              type="submit"
              className="w-full bg-white text-black font-medium py-2 rounded-md hover:bg-neutral-200 transition-colors"
            >
              Submit
            </button>
          </form>

          <p
            id={`${inputId}-id`}
            className="mt-4 text-lg font-semibold text-center opacity-0 transition-opacity duration-300"
          ></p>
        </div>
      </div>
    </div>
  );
}
