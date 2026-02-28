import { Search, MoreHorizontal } from "lucide-react";
import Image from "next/image";
import TrendingItem from "./TrendingItem";
import FollowItem from "./FollowItem";

export default function RightSidebar() {
  return (
    <aside className="w-[350px] hidden xl:block">
      <div className="sticky top-0 h-screen overflow-y-auto px-4 space-y-4">
        {/* Search */}
        <div className="pt-2">
          <div className="flex items-center bg-[#202327] rounded-full px-4 py-2">
            <Search size={18} className="text-gray-400" />
            <input
              placeholder="Search"
              className="bg-transparent outline-none text-white ml-3 w-full text-sm"
            />
          </div>
        </div>

        {/* Premium Card */}
        <div className="bg-[#16181c] rounded-2xl p-4 space-y-3">
          <h2 className="text-xl font-bold text-white">Subscribe to Premium</h2>
          <p className="text-sm text-gray-400">
            Get rid of ads, see analytics and unlock features.
          </p>
          <button className="bg-[#1d9bf0] text-white px-4 py-2 rounded-full font-semibold text-sm">
            Subscribe
          </button>
        </div>

        {/* What's happening */}
        <div className="bg-[#16181c] rounded-2xl">
          <h2 className="text-xl font-bold text-white px-4 py-3">
            What’s happening
          </h2>

          <TrendingItem
            category="News · Trending"
            title="दिल्ली यूनिवर्सिटी"
            posts="12.3K posts"
          />
          <TrendingItem
            category="Trending in India"
            title="#OmNamahShivaya"
            posts="45K posts"
          />
          <TrendingItem
            category="Trending in India"
            title="महादेव धाम"
            posts="8,200 posts"
          />

          <div className="px-4 py-3 text-[#1d9bf0] hover:bg-white/5 cursor-pointer rounded-b-2xl">
            Show more
          </div>
        </div>

        {/* Who to follow */}
        <div className="bg-[#16181c] rounded-2xl">
          <h2 className="text-xl font-bold text-white px-4 py-3">
            Who to follow
          </h2>

          <FollowItem
            name="TechCrunch"
            username="@TechCrunch"
            avatar="https://pbs.twimg.com/profile_images/1096066608034918401/m8wnTWsX_x96.png"
          />

          <FollowItem
            name="Oliver Henry"
            username="@oliverhenry"
            avatar="https://pbs.twimg.com/profile_images/1938118067524931584/bt0LNSFf_x96.jpg"
          />

          <div className="px-4 py-3 text-[#1d9bf0] hover:bg-white/5 cursor-pointer rounded-b-2xl">
            Show more
          </div>
        </div>
      </div>
    </aside>
  );
}
