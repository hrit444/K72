import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";

const Page1 = () => {
  gsap.registerPlugin(ScrollTrigger);

  const imgContainerRef = useRef();
  const imgRef = useRef();

  const imageArray = [
    "https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg",
  ];

  useGSAP(() => {
    gsap.to(imgContainerRef.current, {
      scrollTrigger: {
        trigger: imgContainerRef.current,
        start: "top 28%",
        end: "top -100%",
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: "transform",
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {
          let idx;
          if (elem.progress < 1) {
            idx = Math.floor(elem.progress * imageArray.length);
          } else {
            idx = imageArray.length - 1;
          }
          if (imgRef.current && imageArray[idx]) {
            imgRef.current.src = imageArray[idx];
          }
        },
      },
    });
  }); // Fixed: Added closing bracket and parenthesis

  return (
    <div className="page1 pt-1">
      <div
        ref={imgContainerRef}
        className="h-[20vw] w-[15vw] rounded-2xl absolute top-[10vw] left-[30%] overflow-hidden"
      >
        <img
          ref={imgRef}
          className="h-full w-full object-cover"
          src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg"
          alt=""
        />
      </div>

      <div className="centerText relative">
        <h1 className="text-[20vw] mt-[29vw] leading-[17.5vw] text-center uppercase font-[bfont]">
          Soixan7e <br />
          Douze
        </h1>
        <div className="flex justify-end">
          <p className="font-[lfont] text-[3.2vw] leading-[3vw] w-[60%]">
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Notre
            curiosité nourrit notre créativité. On reste humbles et on dit non
            aux gros egos, même le vôtre. Une marque est vivante. Elle a des
            valeurs, une personnalité, une histoire. Si on oublie ça, on peut
            faire de bons chiffres à court terme, mais on la tue à long terme.
            C'est pour ça qu'on s'engage à donner de la perspective, pour bâtir
            des marques influentes.
          </p>
        </div>
      </div>

      <div className="bottompart py-[10vw] px-[9.5vw]">
        <div className="mtext flex justify-between gap-[2.5vw]">
          <div className="w-1/3">
            <h4 className="text-[1vw] leading-[1.2vw] font-[bfont]">Expertise</h4>
          </div>
          <div className="w-1/3">
            <h4 className="text-[1vw] leading-[1.2vw] font-[bfont]">Stratégie</h4>
            <h4 className="text-[1vw] leading-[1.2vw] font-[bfont]">Publicité</h4>
            <h4 className="text-[1vw] leading-[1.2vw] font-[bfont]">Branding</h4>
            <h4 className="text-[1vw] leading-[1.2vw] font-[bfont]">Design </h4>
            <h4 className="text-[1vw] leading-[1.2vw] font-[bfont]">Contenu</h4>
          </div>
          <div className="w-1/3"></div>
        </div>

        <div className="btext flex justify-between mt-[10vw] gap-[2.5vw]">
          <h5 className="text-black text-[1.05vw] font-[bfont] leading-[1.3vw] w-1/3">
            Nos projets_ naissent dans l'humilité, grandissent dans la curiosité
            et vivent grâce à la créativité sous toutes ses formes.
          </h5>
          <h5 className="text-black text-[1.05vw] font-[bfont] leading-[1.3vw] w-1/3">
            Notre création_ bouillonne dans un environnement où le talent a le
            goût d'exploser. Où on se sent libre d'être la meilleure version de
            soi-même.
          </h5>
          <h5 className="text-black text-[1.05vw] font-[bfont] leading-[1.3vw] w-1/3">
            Notre culture_ c'est l'ouverture aux autres. Point. Tout l'équipage
            participe à bâtir une agence dont on est fiers.
          </h5>
        </div>
      </div>
    </div>
  );
};

export default Page1;