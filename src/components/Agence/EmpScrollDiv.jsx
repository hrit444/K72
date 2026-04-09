import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const EmpScrollDiv = () => {
  gsap.registerPlugin(ScrollTrigger);

  const containerRef = useRef(null);

  const empScroll = [
    {
      upText: "VÉRONIQUE",
      btText: "DEMERS",
      miniText: "conseillère principale",
      img: "https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg",
      z: 10,
    },
    {
      upText: "MEGGIE",
      btText: "LAVOIE",
      miniText: "Directrice conseil",
      img: "https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg",
      z: 11,
    },
  ];

  useGSAP(() => {
    // Continuous scroll animations
    gsap.to(".moveX", {
      xPercent: -100,
      repeat: -1,
      duration: 10,
      ease: "none",
    });

    gsap.fromTo(
      ".moveXrev",
      { xPercent: -100 },
      { xPercent: 0, repeat: -1, duration: 10, ease: "none" }
    );

    // Stacking scroll animations
    const scrollItems = gsap.utils.toArray(".scrollItem");

    scrollItems.forEach((item, idx) => {
      gsap.to(item, {
        ease: "none",
        scrollTrigger: {
          trigger: item,
          start: `top ${15 + 35 * idx}%`, // Fixed: Added percentage and template literal
          end: "bottom bottom",
          endTrigger: ".containerDiv",
          pin: true, // Fixed: Changed to true for proper pinning
          pinSpacing: false, // Fixed: Corrected typo from pinSpaing
          invalidateOnRefresh: true,
        },
      });
    });
  }, []);

  return (
    <div className="containerDiv w-screen min-h-screen flex flex-col bg-blue-500">
      <div
        ref={containerRef}
        className="relative stacked-emp flex flex-col min-h-screen w-screen"
      >
        {empScroll.map((elem, idx) => (
          <div
            key={idx}
            className="scrollItem relative bg-black py-[30vw] flex flex-col justify-center h-screen w-screen overflow-hidden"
          >
            <div className="upScroll absolute flex w-full top-[20%] left-1/2 -translate-x-1/2 z-3 overflow-hidden">
              <div className="moveX shrink-0">
                <div className="flex items-center gap-[5vw] px-[2.5vw]">
                  <h1 className="text-[10vw] leading-none text-[#D3FD50] font-[bfont] whitespace-nowrap">
                    {elem.upText}
                  </h1>
                  <h1 className="text-[10vw] leading-none text-transparent font-[bfont] whitespace-nowrap stroke-text">
                    {elem.upText}
                  </h1>
                </div>
              </div>
              <div className="moveX shrink-0">
                <div className="flex items-center gap-[5vw] px-[2.5vw]">
                  <h1 className="text-[10vw] leading-none text-[#D3FD50] font-[bfont] whitespace-nowrap">
                    {elem.upText}
                  </h1>
                  <h1 className="text-[10vw] leading-none text-transparent font-[bfont] whitespace-nowrap stroke-text">
                    {elem.upText}
                  </h1>
                </div>
              </div>
            </div>

            <div className="imgDiv absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-4 rounded-[1vw] overflow-hidden h-[48vw] w-[30vw]">
              <img
                className="h-full w-full object-cover"
                src={elem.img}
                alt=""
              />
            </div>

            <div className="btScroll absolute flex w-full bottom-[20%] left-1/2 -translate-x-1/2 z-5 overflow-hidden mt-[5vw]">
              <div className="moveXrev shrink-0">
                <div className="flex items-end gap-[5vw] px-[2.5vw]">
                  {/* Set 1 */}
                  <h1 className="text-[10vw] leading-none text-[#D3FD50] font-[bfont] whitespace-nowrap">
                    {elem.btText}
                  </h1>
                  <h4 className="text-white text-[2vw] mb-[1vw] leading-none uppercase whitespace-nowrap">
                    {elem.miniText}
                  </h4>

                  {/* Set 2 */}
                  <h1 className="text-[10vw] leading-none text-transparent font-[bfont] whitespace-nowrap stroke-text">
                    {elem.btText}
                  </h1>
                  <h4 className="text-transparent text-[2vw] mb-[1vw] leading-none uppercase whitespace-nowrap stroke-text-sm">
                    {elem.miniText}
                  </h4>
                </div>
              </div>
              <div className="moveXrev shrink-0">
                <div className="flex items-end gap-[5vw] px-[2.5vw]">
                  {/* Set 1 */}
                  <h1 className="text-[10vw] leading-none text-[#D3FD50] font-[bfont] whitespace-nowrap">
                    {elem.btText}
                  </h1>
                  <h4 className="text-white text-[2vw] mb-[1vw] leading-none uppercase whitespace-nowrap">
                    {elem.miniText}
                  </h4>

                  {/* Set 2 */}
                  <h1 className="text-[10vw] leading-none text-transparent font-[bfont] whitespace-nowrap stroke-text">
                    {elem.btText}
                  </h1>
                  <h4 className="text-transparent text-[2vw] mb-[1vw] leading-none uppercase whitespace-nowrap stroke-text-sm">
                    {elem.miniText}
                  </h4>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmpScrollDiv;