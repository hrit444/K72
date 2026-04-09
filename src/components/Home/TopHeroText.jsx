import React from "react";
import Video from "./Video";

const TopHeroText = () => {
  return (
    <div className="flex flex-col items-center uppercase mt-[.4vw]">
      <h1 className="text-[9.5vw] leading-[8.5vw] font-[lfont]">
        L'étincelle
      </h1>
      <h1 className="text-[9.5vw] leading-[8.5vw] font-[lfont] flex justify-center ">
        qui{" "}
        <div className="h-[7vw] w-[16vw] rounded-full overflow-hidden">
          {" "}
          <Video />{" "}
        </div>{" "}
        génère
      </h1>
      <h1 className="text-[9.5vw] leading-[8.5vw] font-[lfont] ">la créativité</h1>
    </div>
  );
};

export default TopHeroText;
