import BottomText from "../components/Home/BottomText";
import TopHeroText from "../components/Home/TopHeroText";
import Video from "../components/Home/Video";

const Home = () => {
  return (
    <div className="text-white">
      <div className="h-screen w-screen fixed">
        <Video />
      </div>
      <div className="relative h-screen w-screen pt-1 flex flex-col justify-between">
        <TopHeroText />
        <BottomText />
      </div>
    </div>
  );
};

export default Home;
