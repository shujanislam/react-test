export interface ApiField {
  key: string;
  value: string;
}

export default function CreateApiBlock(
  method: string,
  endpoint: string,
  dataRaw: string | null,
  fields: ApiField[],
  url: string | null,
  colorClass: string
) {
  return (
    <div className="flex justify-center items-center w-full">
      <div className="mb-3 mt-8 w-[80%] max-w-3xl border border-neutral-800 bg-black rounded-lg hover:border-neutral-700 transition-colors duration-200">

        {/* Header */}
        <div
          className="flex w-full items-center justify-between px-4 py-3 cursor-pointer select-none"
          onClick={(e) => {
            const root = e.currentTarget.parentElement!;
            const content = root.querySelector(".route-content") as HTMLElement;
            const icon = root.querySelector(".route-icon") as HTMLElement;

            content.classList.toggle("hidden");
            icon.classList.toggle("rotate-90");
          }}
        >
          <div className="flex items-center space-x-3">
            <span
              className={`px-2 py-0.5 rounded text-xs font-semibold font-mono uppercase ${colorClass}`}
            >
              {method}
            </span>
            <span className="font-mono text-gray-200 text-sm tracking-wide">
              {endpoint}
            </span>
          </div>

          <svg
            className="route-icon w-4 h-4 text-gray-400 transition-transform duration-200 rotate-90"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>

        {/* Content */}
        <div className="route-content hidden px-4 pb-4 text-sm text-gray-300 space-y-3">

          {/* GET example view */}
          {method === "GET" ? (
            <div className="mt-2 p-3 bg-neutral-950 border border-neutral-800 rounded-md font-mono text-xs text-gray-400 overflow-x-auto">
              <pre>{dataRaw || `{"status":"ok","message":"Example GET response"}`}</pre>
            </div>
          ) : (
            <>
              {fields.length > 0 ? (
                fields.map((f, i) => (
                  <div key={i} className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder={f.key}
                      className="p-2 rounded-md bg-neutral-950 text-gray-100 border border-neutral-800 focus:border-neutral-600 outline-none"
                    />
                    <input
                      type="text"
                      placeholder={f.value}
                      className="p-2 rounded-md bg-neutral-950 text-gray-100 border border-neutral-800 focus:border-neutral-600 outline-none"
                    />
                  </div>
                ))
              ) : (
                <p className="text-neutral-500">No parameters</p>
              )}
            </>
          )}

          {/* Try button */}
          <button
            className="border border-neutral-800 p-4 w-full rounded-md hover:bg-white hover:text-black transition-colors"
            onClick={async (e) => {
              const root = (e.currentTarget as HTMLElement).closest(".route-content")!;
              const box = root.querySelector(".api-response") as HTMLElement;

              const show = (val: any) => {
                box.classList.remove("hidden");
                box.textContent = typeof val === "string" ? val : JSON.stringify(val, null, 2);
              };

              try {
                const res = await fetch(`${url || ""}${endpoint}`, {
                  method,
                  headers: { "Content-Type": "application/json" }
                });

                const data = await res.json();
                show(data);
              } catch (err: any) {
                show(`${method} error: ${err.message}`);
              }
            }}
          >
            Try {method}
          </button>

          {/* API response */}
          <div className="api-response hidden mt-3 p-3 bg-neutral-950 border border-neutral-800 rounded-md font-mono text-xs overflow-x-auto"></div>

        </div>
      </div>
    </div>
  );
}
