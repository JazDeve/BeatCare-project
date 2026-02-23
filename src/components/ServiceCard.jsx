export default function ServiceCard({ service, onBook }) {
  return (
    <div className="group rounded-3xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-gray-900 group-hover:underline truncate">
            {service.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-gray-600 line-clamp-3">
            {service.desc}
          </p>
        </div>

        {/* Badge */}
        <span className="shrink-0 rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
          Service
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500">Price</p>
          <p className="text-xl font-extrabold text-gray-900">${service.price}</p>
        </div>

        <button
          onClick={onBook}
          className="rounded-2xl bg-black px-5 py-3 text-sm font-semibold text-white
                     hover:opacity-90 active:scale-[0.99] transition"
        >
          Book
        </button>
      </div>
    </div>
  );
}