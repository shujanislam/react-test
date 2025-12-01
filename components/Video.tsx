export default function Video (url: string) {
  return(
    <div className="flex justify-center items-center py-16">
      <div className="w-full max-w-3xl bg-black border border-neutral-800 rounded-2xl shadow-lg hover:border-neutral-700">

        <div className="relative w-full pb-[56.25%] overflow-hidden rounded-xl border border-neutral-800">
          <iframe
            src={url}
            className="absolute top-0 left-0 w-full h-full rounded-xl"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

      </div>
    </div>
  );
}
