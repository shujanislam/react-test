export default function Button (label: string) {
  return(
    <div className="flex justify-center items-center">
      <button className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2">
        {label}
      </button>
    </div>
  );
}
