export default function Image (src: string) {
  return(
          <div className="flex justify-center my-6">
            <img
              src={src}
              alt="Image"
              loading="lazy"
              className="w-full max-w-3xl h-auto rounded-xl border border-neutral-800/50 shadow-sm hover:shadow-md transition-shadow duration-300"
            />
          </div>
  );
}
