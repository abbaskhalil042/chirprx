import Image from "next/image";

function FollowItem({
  name,
  username,
  avatar,
}: {
  name: string;
  username: string;
  avatar: string;
}) {
  return (
    <div className="px-4 py-3 hover:bg-white/5 cursor-pointer flex justify-between items-center">
      <div className="flex gap-3 items-center">
        <Image
          src={avatar}
          alt={name}
          width={40}
          height={40}
          className="rounded-full"
        />
        <div>
          <p className="text-sm font-semibold text-white">{name}</p>
          <p className="text-xs text-gray-500">{username}</p>
        </div>
      </div>

      <button className="bg-white text-black text-sm px-4 py-1.5 rounded-full font-semibold">
        Follow
      </button>
    </div>
  );
}

export default FollowItem;
