import { ScrollTrigger } from "gsap/all";
import ProjetCard from "../components/Projets/ProjetCard";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Projets = () => {
  const projetImages = [
    {
      img1: "../../public/images/others/img1.png",
      img2: "../../public/images/others/img2.jpg",
    },
    {
      img1: "../../public/images/others/img3.jpg",
      img2: "../../public/images/others/img4.jpg",
    },
    {
      img1: "../../public/images/others/img5.jpg",
      img2: "../../public/images/others/img6.jpg",
    },
    {
      img1: "../../public/images/others/img7.jpg",
      img2: "../../public/images/others/img8.jpg",
    },
    {
      img1: "../../public/images/others/img9.jpg",
      img2: "../../public/images/others/img10.jpg",
    },
    {
      img1: "../../public/images/others/img11.jpg",
      img2: "../../public/images/others/img12.jpg",
    },
    {
      img1: "../../public/images/others/img13.jpg",
      img2: "../../public/images/others/img14.jpg",
    },
    {
      img1: "../../public/images/others/img15.jpg",
      img2: "../../public/images/others/img16.jpg",
    },
  ];

  gsap.registerPlugin(ScrollTrigger)

  useGSAP(() => {
    gsap.from(".projectContainer", {
      height: "50px",
      stagger: {
        amount: .4,
      },
      scrollTrigger: {
        trigger: ".projectWrapper",
        start: "top 90%",
        end: "top -100%",
        scrub: true,
      },
    });
  });

  return (
    <div className="p-2">
      <div className="pt-[23vw]">
        <h1 className="font-[bfont] text-black uppercase text-[10.5vw] ">
          projets
        </h1>
      </div>
      <div className="projectWrapper -mt-20">
        {projetImages.map((elem, idx) => {
          return (
            <div className="projectContainer w-full h-[30vw] flex gap-2.5 mb-4">
              <ProjetCard key={idx} img1={elem.img1} img2={elem.img2} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Projets;
