import { Button } from "@/components/ui/button";
import { sidebar } from "@/constant/Sidebar";
import { MoreHorizontal, TwitchIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const SidebarLeft = () => {
  return (
    <div className="text-black flex flex-col justify-between h-full px-6 py-2">
      <div>
        <div
          dir="ltr"
          className="w-12 h-12 mb-2 p-2 hover:bg-black/10  transition-all duration-300 rounded-full  cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="r-4qtqp9 r-yyyyoo r-dnmrzs r-bnwqim r-lrvibr r-m6rgpd r-lrsllp r-18jsvk2 r-16y2uox r-8kz0gk"
          >
            <g>
              <path d="M21.742 21.75l-7.563-11.179 7.056-8.321h-2.456l-5.691 6.714-4.54-6.714H2.359l7.29 10.776L2.25 21.75h2.456l6.035-7.118 4.818 7.118h6.191-.008zM7.739 3.818L18.81 20.182h-2.447L5.29 3.818h2.447z" />
            </g>
          </svg>

          <div className="css-175oi2r r-xoduu5">
            <span className="css-1jxf684 r-dnmrzs r-1udh08x r-1udbk01 r-3s2u2q r-bcqeeo r-1ttztb7 r-qvutc0 r-poiln3 r-1inkyih r-rjixqe"></span>
          </div>
        </div>
        <div>
          {sidebar.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.id}
                href={item.href}
                className="flex items-center gap-3 py-3 text-lg font-semibold w-fit px-2  transition-all duration-300  rounded-full hover:bg-black/10"
              >
                <Icon size={24} />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <div className="  mt-4">
            <Link href="/compose/post" className="block">
              <Button className="w-full rounded-full bg-[#1d9bf0] text-lg py-6 text-white font-bold hover:bg-black/90 cursor-pointer transition">
                Post
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <div>
        <Button
          variant={"outline"}
          className="flex items-center cursor-pointer justify-between text-black w-full px-2 py-8 rounded-full hover:bg-gray-100 transition"
        >
          {/* Left section */}
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <Image
              src="https://pbs.twimg.com/profile_images/2005227373667770368/PFT6ksQn_x96.jpg"
              alt="Abbas Khalil"
              width={40}
              height={40}
              className="rounded-full"
            />

            {/* Name + Username */}
            <div className="hidden xl:flex flex-col text-left">
              <span className="font-semibold ">Abbas Khalil</span>
              <span className="text-gray-500 text-sm">@abbas_042</span>
            </div>
          </div>

          {/* Right section */}
          <MoreHorizontal className="hidden xl:block" size={20} />
        </Button>
      </div>
    </div>
  );
};

export default SidebarLeft;
