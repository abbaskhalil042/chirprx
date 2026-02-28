"use client";
import { GoogleLogin } from "@react-oauth/google";
import RightSidebar from "./RightSidebar";

const Suggestions = () => {
  return (
    <div className="text-black h-[100vh]  sticky top-0">
      <div className=" no-scrollbar">
        <GoogleLogin onSuccess={(cred) => console.log(cred)} />
        <RightSidebar />
      </div>
    </div>
  );
};

export default Suggestions;
