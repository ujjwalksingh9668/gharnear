export default function RoomCard({
  title,
  location,
  price,
  unit,
  image,
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
      {/* IMAGE */}
      <img
        src={image}
        alt={title}
        className="w-full h-52 object-cover"
      />

      {/* CONTENT */}
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-900">
          {title}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          {location}
        </p>

        <div className="flex justify-between items-center mt-4">
          <div>
            <p className="text-emerald-600 font-bold text-lg">
              {price}
            </p>
            <p className="text-xs text-gray-400">
              {unit}
            </p>
          </div>

          {/* SAFE BUTTON – NO REDIRECT */}
          <button
            className="
              px-4 py-2
              text-sm font-medium
              rounded-lg
              bg-[#6C63FF]
              text-white
              hover:bg-[#5a52e0]
            "
            onClick={() => alert("Room detail page coming soon")}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
