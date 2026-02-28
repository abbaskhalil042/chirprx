"use client";
import TweetCard from "./TweetCard";
import { GoogleLogin } from "@react-oauth/google";

const Feed = () => {
  return (
    <div className="border-r border-l">
      <TweetCard />
      <TweetCard />
      <TweetCard />
      <TweetCard />
      <TweetCard />
    </div>
  );
};

export default Feed;
