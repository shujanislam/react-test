export default function Navbar(labels: string[], links: string[]) {
  return(

          <nav className="fixed top-0 left-0 w-full bg-black border-b border-gray-800 z-50">
            <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between">
              {/* Desktop menu */}
              <div className="hidden md:flex items-center space-x-6">
                {labels.map((item, i) => (
                  <a
                    key={i}
                    href={links[i]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 text-gray-300 no-blue font-medium hover:text-white transition"
                  >
                    {item}
                  </a>
                ))}
              </div>
              {/* Search bar */}
              <div className="hidden md:block relative">
                <input
                  type="text"
                  placeholder="Search docs..."
                  className="w-128 rounded bg-black text-gray-200 placeholder-gray-500 px-4 py-2 pr-14 border border-gray-700"
                  onFocus={() => { 
                    const el = document.getElementById("ctrl-key");
                    if (el) el.style.visibility = "hidden";
                  }} 
                  onBlur={() => { 
                    const el = document.getElementById("ctrl-key");
                    if (el) el.style.visibility = "visible";
                  }} 
                />
                <div id="ctrl-key" className="absolute right-2 top-1/2 -translate-y-1/2 transform flex items-center space-x-1 text-xs text-gray-400">
                  <kbd className="px-2 py-0.5 bg-black border border-gray-700 rounded">
                    Ctrl
                  </kbd>
                  <span>+</span>
                  <kbd className="px-2 py-0.5 bg-black border border-gray-700 rounded">
                    K
                  </kbd>
                </div>
              </div>
              {/* Mobile button */}
              <button
                className="md:hidden text-gray-300 hover:text-white focus:outline-none"
                onClick={() =>
                  document
                    .getElementById("mobileMenu")
                    ?.classList.toggle("hidden")
                }
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
            {/* Mobile menu */}
            <div
              id="mobileMenu"
              className="hidden md:hidden border-t border-gray-800 bg-black px-4 py-3 space-y-2"
            >
              {labels.map((item, i) => (
                <a
                  key={i}
                  href={links[i]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-3 py-2 text-gray-300 hover:text-white transition"
                >
                  {item}
                </a>
              ))}
              <input
                type="text"
                placeholder="Search..."
                className="w-full rounded bg-gray-900 text-gray-200 placeholder-gray-500 px-4 py-2 border border-gray-700 focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>
          </nav>
  );
}
