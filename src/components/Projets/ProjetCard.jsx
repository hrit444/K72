const ProjetCard = ({ img1, img2 }) => {
  return (
    <>
      <div className="w-1/2 group transition-all rounded-none hover:rounded-[2.5vw] overflow-hidden h-full relative">
        <img className="img h-full w-full object-cover" src={img1} alt="" />
        <div className="opacity-0 group-hover:opacity-100 h-full w-full transition-all absolute top-0 left-0 flex items-center justify-center bg-black/10">
          <h2 className="uppercase transition-all text-white font-[bfont] text-[3.3vw] leading-[3vw] pt-[.5vw] px-[1vw] rounded-[2vw] border-2 border-white ">
            voir le projet
          </h2>
        </div>
      </div>
      <div className="w-1/2 group transition-all rounded-none hover:rounded-[2vw] overflow-hidden h-full relative">
        <img className="group-hover:scale-110 transition-all h-full w-full object-cover" src={img2} alt="" />
        <div className="opacity-0 group-hover:opacity-100 h-full w-full transition-all absolute top-0 left-0 flex items-center justify-center bg-black/20">
          <h2 className="uppercase transition-all text-white font-[bfont] text-[3.3vw] leading-[3vw] pt-[.5vw] px-[1vw] rounded-[2vw] border-2 border-white ">
            voir le projet
          </h2>
        </div>
      </div>
    </>
  );
};

export default ProjetCard;
