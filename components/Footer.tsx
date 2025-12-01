export default function Footer(items: string[]){
  return(

          <footer className="w-full h-64 border-t border-neutral-800 bg-black text-gray-400 py-8 px-6 mt-12">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-2 text-gray-500"></div>

              {/* Links */}
              <div className="flex flex-wrap justify-center text-sm font-medium space-x-3">
                {items.map((item, i) => (
                  <span key={i} className="flex items-center">
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors duration-200 no-blue"
                    >
                      {item}
                    </a>
                    {i !== items.length - 1 && (
                      <span className="text-neutral-700 px-2">•</span>
                    )}
                  </span>
                ))}
              </div>

              {/* Copyright */}
              <p className="text-xs text-gray-600">
                © {new Date().getFullYear()} All rights reserved.
              </p>
            </div>
          </footer>
  );
}
