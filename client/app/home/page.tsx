import Feed from "@/components/app-components/home/Feed";
import SidebarLeft from "@/components/app-components/home/SidebarLeft";
import Suggestions from "@/components/app-components/home/Suggestions";

const Home = () => {
  return (
    <div className="flex">
      <div className="h-full overflow-auto">
        <Feed />
      </div>

      <div>
        <Suggestions />
      </div>
    </div>
  );
};

export default Home;
