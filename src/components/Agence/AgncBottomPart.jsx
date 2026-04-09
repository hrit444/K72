import "./AgncBottomPart.css";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { Link } from "react-router-dom";

const AgncBottomPart = () => {
  gsap.registerPlugin(ScrollTrigger);

  const containRef = useRef(null);

  const webScroll = [
    {
      miniText: "Opto-Réseau",
      CenterText: "On vous voit comme personne",
      img: "https://k72.ca/images/caseStudies/Opto/thumbnailimage_opto.jpg?w=1280&h=960&s=938f0bfb3de1ff2a2846b884eec2d757",
      z: 10,
    },
    {
      miniText: "Lamajeure",
      CenterText: "Lamajeure",
      img: "https://k72.ca/images/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img.jpg?w=1280&h=960&s=1d30e394b903c242ad9a4f2cb2463cda",
      z: 11,
    },
    {
      miniText: "Lassonde",
      CenterText: "Fruité",
      img: "https://k72.ca/images/caseStudies/FRUITE/Fruite_thumbnail_bbq.jpg?w=1280&h=960&s=953c1f702bec28d66d07e95bc1261821",
      z: 12,
    },
  ];

  useGSAP(() => {
    const scrollItems = gsap.utils.toArray(".scrl");

    scrollItems.forEach((item, idx) => {
      gsap.to(item, {
        ease: "none",
        borderTopLeftRadius: "0vw",
        borderTopRightRadius: "0vw",
        scrollTrigger: {
          trigger: item,
          start: `top ${15 + 35 * idx}%`, // Fixed: Added percentage and template literal
          end: "bottom bottom",
          endTrigger: ".containerDiv2",
          pin: true, // Fixed: Changed to true for proper pinning
          pinSpacing: false, // Fixed: Corrected typo from pinSpaing
          invalidateOnRefresh: true,
        },
      });
    });
  }, []);

  return (
    <div className="containerDiv2 w-screen min-h-screen flex flex-col relative overflow-hidden">
      <h5 className="absolute top-2 left-1/2 -translate-x-1/2 uppercase text-[1.3vw] z-20 text-white font-[lfont]">
        {" "}
        Voir tous les projets{" "}
      </h5>

      <div
        ref={containRef}
        className="relative stacked-emp flex flex-col min-h-screen w-screen"
      >
        {webScroll.map((elem, idx) => (
          <div
            key={idx}
            className="scrl rounded-tl-[2vw] rounded-tr-[2vw] relative flex items-center justify-center h-screen w-screen overflow-hidden"
          >
            <img
              className="absolute top-0 left-0 object-cover h-full w-full"
              src={elem.img}
              alt=""
            />

            <div className="relative text-white text-center ">
              <h5 className="text-[2vw]">{elem.miniText}</h5>
              <h2 className="underlinedText text-[5vw] text-nowrap font-[bfont]">
                {elem.CenterText}
              </h2>
            </div>
          </div>
        ))}

        <div className="scrl relative flex flex-col items-center justify-between h-1/2 w-screen overflow-hidden bg-black gap-[25vw]">
          <div className="topDiv w-screen flex items-center justify-between px-[1vw] mt-2">
            <div className="flex justify-center font-[bfont] uppercase gap-1">
              <Link
                to="/projects"
                className="border-2 border-white text-white rounded-full px-[2vw] overflow-hidden ease-linear  hover:border-[#D3FD50] hover:text-[#D3FD50]"
              >
                <h4 className="text-[4.5vw] leading-[4vw] mt-[1.1vw]">fb</h4>
              </Link>
              <Link
                to="/projects"
                className="border-2 border-white text-white rounded-full px-[2vw] overflow-hidden ease-linear  hover:border-[#D3FD50] hover:text-[#D3FD50]"
              >
                <h4 className="text-[4.5vw] leading-[4vw] mt-[1.1vw]">ig</h4>
              </Link>
              <Link
                to="/projects"
                className="border-2 border-white text-white rounded-full px-[2vw] overflow-hidden ease-linear  hover:border-[#D3FD50] hover:text-[#D3FD50]"
              >
                <h4 className="text-[4.5vw] leading-[4vw] mt-[1.1vw]">in</h4>
              </Link>
              <Link
                to="/projects"
                className="border-2 border-white text-white rounded-full px-[2vw] overflow-hidden ease-linear  hover:border-[#D3FD50] hover:text-[#D3FD50]"
              >
                <h4 className="text-[4.5vw] leading-[4vw] mt-[1.1vw]">be</h4>
              </Link>
            </div>
            <div className="font-[bfont] uppercase flex justify-end ">
              <Link
                to="/projects"
                className="border-2 border-white text-white rounded-full px-[2vw] overflow-hidden ease-linear  hover:border-[#D3FD50] hover:text-[#D3FD50]"
              >
                <h4 className="text-[4.5vw] leading-[4vw] mt-[1.1vw]">contact</h4>
              </Link>
            </div>
          </div>
          <div className="w-screen flex items-center justify-between px-[1vw] mb-2 text-white uppercase text-[.9vw]">
            <h4>Politique de confidentialité</h4>
            <h4>Avis de confidentialité</h4>
            <h4>Rapport éthique</h4>
            <h4>options de consentement</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgncBottomPart;