import { MoreHorizontal } from "lucide-react";

function TrendingItem({
    category,
    title,
    posts,
  }: {
    category: string;
    title: string;
    posts: string;
  }) {
    return (
      <div className="px-4 py-3 hover:bg-white/5 cursor-pointer transition">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs text-gray-500">{category}</p>
            <p className="text-sm font-semibold text-white mt-1">{title}</p>
            <p className="text-xs text-gray-500 mt-1">{posts}</p>
          </div>
          <MoreHorizontal size={18} className="text-gray-500" />
        </div>
      </div>
    );
  }
  

  export default TrendingItem