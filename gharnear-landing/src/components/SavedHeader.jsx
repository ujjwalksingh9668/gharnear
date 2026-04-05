export default function SavedHeader() {
  return (
    <div className="flex flex-col md:flex-row justify-between mb-8">
      <div>
        <h1 className="text-3xl font-bold">Saved Rooms</h1>
        <p className="text-gray-500 mt-2">
          You have 3 shortlisted properties pending review.
        </p>
      </div>

      <div className="flex gap-3 mt-4 md:mt-0">
        <button className="border px-4 py-2 rounded-lg flex items-center gap-2">
          <span className="material-icons text-sm">sort</span> Sort by
        </button>
        <button className="border px-4 py-2 rounded-lg flex items-center gap-2">
          <span className="material-icons text-sm">filter_list</span> Filter
        </button>
      </div>
    </div>
  );
}
