import { Link } from "react-router-dom";

const BottomText = () => {
  return (
    <div className="flex flex-col mb-[.5vw]">
      <div className="flex justify-end ">
        <p className="w-[13%] text-[.75vw] font-[lfont] mb-[2vw] mr-[1vw]">
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          K72 est une agence qui pense chaque action pour nourrir la marque.
          Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée
          l’étincelle pour générer de l’émotion. Pour assurer une relation
          honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce
          qui doit être fait.
        </p>
      </div>
      <div className="flex justify-center font-[bfont] uppercase gap-[1vw]">
        <Link to="/projets" className="border-3 rounded-full px-[2vw] overflow-hidden ease-linear  hover:border-[#D3FD50] hover:text-[#D3FD50]">
          <h4 className="text-[6.4vw] leading-[5vw] mt-[1.1vw]">projets</h4>
        </Link>
        <Link to="/agence" className="border-3 rounded-full px-[2vw] overflow-hidden ease-linear hover:border-[#D3FD50] hover:text-[#D3FD50]">
          <h4 className="text-[6.4vw] leading-[5vw] mt-[1.1vw]">agence</h4>
        </Link>
      </div>
    </div>
  );
};

export default BottomText;
