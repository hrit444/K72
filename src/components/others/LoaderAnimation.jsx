import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useLocation } from "react-router-dom";

const LoaderAnimation = ({children}) => {

  const currentPath = useLocation().pathname

  const stairParentRef = useRef(null)
  const appRef = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline()

    tl.to(stairParentRef.current,{
      display: "block"
    })
    tl.from(".stair", {
      height: 0,
      stagger: {
        amount: -0.25,
      },
    }),
    tl.to(".stair", {
      y: "100%",
      stagger: {
        amount: -0.25,
      },
    })
    tl.to(stairParentRef.current,{
      display: "none"
    })
    tl.to(".stair", {
      y: "0%"
    })

    gsap.from(appRef.current,{
      opacity: 0,
      delay: 1.4,
      scale: 1.3
    })
  },[currentPath]);

  return (
    <>
    <div ref={stairParentRef} className="fixed h-screen w-full top-0 z-99">
      <div className="h-full w-full flex">
        <div className="stair w-1/5 h-full bg-black"></div>
        <div className="stair w-1/5 h-full bg-black"></div>
        <div className="stair w-1/5 h-full bg-black"></div>
        <div className="stair w-1/5 h-full bg-black"></div>
        <div className="stair w-1/5 h-full bg-black"></div>
      </div>
    </div>
    <div ref={appRef}>{children}</div>
    </>
  );
};

export default LoaderAnimation;
