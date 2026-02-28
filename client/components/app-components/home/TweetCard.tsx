import Image from "next/image";
import {
  MessageCircle,
  Repeat2,
  Heart,
  BarChart2,
  Bookmark,
  Share,
  MoreHorizontal,
  CheckCircle,
} from "lucide-react";
import { Action } from "./Action";

export default function TweetCard() {
  return (
    <article className="border-t border-gray-200 px-4 py-3 hover:bg-slate-50 transition cursor-pointer">
      <div className="flex gap-3">
        {/* Avatar */}
        <Image
          src="https://pbs.twimg.com/profile_images/1785089965619118080/NATKmh45_x96.jpg"
          alt="User"
          width={40}
          height={40}
          className="rounded-full h-fit"
        />

        <div className="">
          {/* Header */}
          <div className="flex justify-between text-black">
            <div className="flex items-center gap-1 text-[15px]">
              <span className="font-semibold hover:underline">
                Not Elon Musk
              </span>

              <CheckCircle size={16} className="text-blue-500 fill-blue-500" />

              <span className="text-gray-500">@ElonMuskAOC · 3h</span>
            </div>

            <button className="p-1 rounded-full cursor-pointer hover:bg-gray-100 text-gray-500">
              <MoreHorizontal size={18} />
            </button>
          </div>

          {/* Tweet Text */}
          <p className="mt-1 text-[15px] text-black leading-5">
            Hey <span className="text-[#1d9bf0]">@grok</span> keep only the best
            app
          </p>

          {/* Media */}
          <div className="mt-3 rounded-2xl overflow-hidden border border-gray-800">
            <Image
              src="https://pbs.twimg.com/media/HBGppEjakAMpdey?format=jpg&name=medium"
              alt="Tweet media"
              width={600}
              height={340}
              className="w-full object-cover"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-between mt-3 text-gray-500">
            <Action icon={<MessageCircle size={18} />} count="94" />
            <Action icon={<Repeat2 size={18} />} count="24" />
            <Action icon={<Heart size={18} />} count="123" />
            <Action icon={<BarChart2 size={18} />} count="78K" />
            <Action icon={<Bookmark size={18} />} />
            <Action icon={<Share size={18} />} />
          </div>
        </div>
      </div>
    </article>
  );
}
