export default function Sidebar (sections: string[]) {
  return(
          <div className="flex">
            {/* Sidebar */}
            <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-black border-r border-gray-800 p-4 overflow-y-auto hidden md:block">
              <nav className="space-y-2">
                {sections.map((section, idx) => {
                  const headerMatch = section.match(/\[(.*?)\]/);
                  const itemsMatch = section.match(/\{(.*?)\}/);

                  const header = headerMatch
                    ? headerMatch[1].trim()
                    : "Section";

                  const items = itemsMatch
                    ? itemsMatch[1]
                        .split(",")
                        .map((i) => i.trim())
                        .filter((i) => i.length > 0)
                    : [];

                  const hasChildren = items.length > 0;

                  return (
                    <div key={idx} className="group mt-8">
                      <button
                        className="w-full text-left px-4 py-2 text-gray-300 hover:text-white font-medium flex justify-between items-center"
                        onClick={(e) => {
                          if (!hasChildren) return;
                          const parent = (e.currentTarget as HTMLElement)
                            .parentElement;
                          parent?.classList.toggle("open");
                        }}
                      >
                        {header}

                        {hasChildren && (
                          <svg
                            className="w-4 h-4 text-gray-500 group-hover:text-gray-300 transition-transform duration-200 group-[.open]:rotate-90"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        )}
                      </button>

                      {hasChildren && (
                        <ul className="hidden group-[.open]:block border-l border-gray-800 ml-2">
                          {items.map((item: any, i: any) => (
                            <li
                              key={i}
                              className="pl-6 py-1 text-gray-400 hover:text-white cursor-pointer transition"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </nav>
            </aside>

            {/* Ensure right content shifts */}
            <div className="flex-1 ml-64 px-8" />
          </div>
  );
}
