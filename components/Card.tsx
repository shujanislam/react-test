export default function Card (header: string, details: string) {
  return(
          <div className="flex justify-center items-center py-16">
            <div className="w-full max-w-3xl bg-black border border-neutral-800 rounded-2xl shadow-lg p-8 hover:border-neutral-700">
              <h3 className="text-2xl font-semibold text-white mb-2">
                {header || "Card Title"}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {details || "Card description goes here."}
              </p>
            </div>
          </div>
  );
}
