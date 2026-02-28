export function Action({
  icon,
  count,
}: {
  icon: React.ReactNode;
  count?: string;
}) {
  return (
    <button className="group flex items-center gap-2 text-sm cursor-pointer">
      <div className="p-2 rounded-full group-hover:bg-gray-100  transition">
        {icon}
      </div>

      {count && <span className=" transition">{count}</span>}
    </button>
  );
}
