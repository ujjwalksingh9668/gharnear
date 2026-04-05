export default function Pagination() {
  return (
    <div className="flex justify-center mt-8 gap-2">
      <button className="px-3 py-1 border rounded">1</button>
      <button className="px-3 py-1 border rounded bg-[#6C63FF] text-white">2</button>
      <button className="px-3 py-1 border rounded">3</button>
      <button className="px-3 py-1 border rounded">…</button>
      <button className="px-3 py-1 border rounded">15</button>
    </div>
  );
}
