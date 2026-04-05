export default function FilterSidebar({ filters, setFilters }) {
  const roomTypeMap = {
    "Private Room": "Private Room",
    "Shared/2 Sharing": "Shared/2",
    "Shared/3+ Sharing": "Shared/3+",
    "Entire Flat": "Flat",
  };

  const distanceMap = {
    "< 1km (Walking)": 1,
    "1 - 3 km": 3,
    "3 - 5 km": 5,
    "5+ km": 999,
  };

  const genderOptions = ["Boys", "Girls", "Any"];

  const handleResetAll = () => {
    setFilters({
      priceMin: 3000,
      priceMax: 20000,
      roomTypes: [],
      gender: null,
      distance: null,
    });
  };

  const handleRoomTypeChange = (type, checked) => {
    if (checked) {
      setFilters({
        ...filters,
        roomTypes: [...filters.roomTypes, type],
      });
    } else {
      setFilters({
        ...filters,
        roomTypes: filters.roomTypes.filter((t) => t !== type),
      });
    }
  };

  return (
    <div className="bg-white p-5 rounded-lg sticky top-6 space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-semibold text-lg">Filters</h3>
        <button
          onClick={handleResetAll}
          className="text-blue-600 text-sm font-medium hover:underline"
        >
          RESET ALL
        </button>
      </div>

      {/* Price Range */}
      <div>
        <label className="text-xs text-gray-600 font-semibold block mb-3">
          Price Range
        </label>
        <div className="flex gap-2 mb-3">
          <input
            type="number"
            value={filters.priceMin}
            onChange={(e) =>
              setFilters({ ...filters, priceMin: Number(e.target.value) })
            }
            className="w-1/2 border px-3 py-2 rounded text-sm"
          />
          <input
            type="number"
            value={filters.priceMax}
            onChange={(e) =>
              setFilters({ ...filters, priceMax: Number(e.target.value) })
            }
            className="w-1/2 border px-3 py-2 rounded text-sm"
          />
        </div>
        <input
          type="range"
          min="0"
          max="30000"
          value={filters.priceMax}
          onChange={(e) =>
            setFilters({ ...filters, priceMax: Number(e.target.value) })
          }
          className="w-full"
        />
        <p className="text-xs text-gray-600 mt-2">
          ₹{filters.priceMin.toLocaleString()} - ₹{filters.priceMax.toLocaleString()}
        </p>
      </div>

      {/* Room Type */}
      <div>
        <label className="text-xs text-gray-600 font-semibold block mb-3">
          Room Type
        </label>
        <div className="space-y-2">
          {Object.entries(roomTypeMap).map(([display, value]) => (
            <label key={display} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={filters.roomTypes.includes(value)}
                onChange={(e) => handleRoomTypeChange(value, e.target.checked)}
                className="w-4 h-4 rounded"
              />
              <span className="ml-2 text-sm">{display}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Gender Preference */}
      <div>
        <label className="text-xs text-gray-600 font-semibold block mb-3">
          Gender Preference
        </label>
        <div className="flex gap-2">
          {genderOptions.map((gender) => (
            <button
              key={gender}
              onClick={() =>
                setFilters({
                  ...filters,
                  gender: filters.gender === gender ? null : gender,
                })
              }
              className={`flex-1 px-3 py-2 rounded text-sm font-medium ${
                filters.gender === gender
                  ? "bg-blue-600 text-white"
                  : "border text-gray-700"
              }`}
            >
              {gender}
            </button>
          ))}
        </div>
      </div>

      {/* Distance from College */}
      <div>
        <label className="text-xs text-gray-600 font-semibold block mb-3">
          Distance from College
        </label>
        <div className="space-y-2">
          {Object.entries(distanceMap).map(([display, value]) => (
            <label key={display} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="distance"
                checked={filters.distance === value}
                onChange={() => setFilters({ ...filters, distance: value })}
                className="w-4 h-4"
              />
              <span className="ml-2 text-sm">{display}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
