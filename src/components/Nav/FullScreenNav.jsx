import { useNavigate } from 'react-router-dom'
import './FullScreenNav.css'

const FullScreenNav = ({navOpen, setNavOpen}) => {

  const navigate = useNavigate()

  return (
    <div className={`fullscreennav bg-black text-white h-screen w-screen flex items-center z-4 justify-center overflow-hidden ${navOpen? "fixed" : "hidden"}`}>
      <div className="all-links w-full">

        <div onClick={()=>{navigate("/"); setNavOpen(false)}} className="link cursor-pointer w-full border-y border-white relative h-[7.2vw]">
          <h1 className='font-[bfont] text-[7vw] leading-[5.5vw] mt-[1.5vw] text-center uppercase'>home</h1>
          <div className='movelink bg-[#D3FD50] flex h-0 opacity-0 transition-all overflow-hidden absolute top-0'>
            <div className='moveX flex text-black  items-center'>
              <h2 className='whitespace-nowrap font-[bfont] text-[7vw] leading-[5.5vw] mt-[1.5vw] uppercase'>pour tout savoir</h2>
              <div className='w-[15vw] shrink-0 h-[5vw] rounded-full overflow-hidden'>
                <img className='h-full w-full object-cover' src="/images/others/img3.jpg" alt="" />
              </div>
              <h2 className='whitespace-nowrap font-[bfont] text-[7vw] leading-[5.5vw] mt-[1.5vw] uppercase'>pour tout savoir</h2>
              <div className='w-[15vw] shrink-0 h-[5vw] rounded-full overflow-hidden'>
                <img className='h-full w-full object-cover' src="/images/others/img4.jpg" alt="" />
              </div>
            </div>
            <div className='moveX flex text-black  items-center'>
              <h2 className='whitespace-nowrap font-[bfont] text-[7vw] leading-[5.5vw] mt-[1.5vw] uppercase'>pour tout savoir</h2>
              <div className='w-[15vw] shrink-0 h-[5vw] rounded-full overflow-hidden'>
                <img className='h-full w-full object-cover' src="/images/others/img3.jpg" alt="" />
              </div>
              <h2 className='whitespace-nowrap font-[bfont] text-[7vw] leading-[5.5vw] mt-[1.5vw] uppercase'>pour tout savoir</h2>
              <div className='w-[15vw] shrink-0 h-[5vw] rounded-full overflow-hidden'>
                <img className='h-full w-full object-cover' src="/images/others/img4.jpg" alt="" />
              </div>
            </div>
          </div>
        </div>

        <div onClick={()=>{navigate("/projets"); setNavOpen(false) }} className="link cursor-pointer w-full border-y border-white relative h-[7.2vw]">
          <h1 className='font-[bfont] text-[7vw] leading-[5.5vw] mt-[1.5vw] text-center uppercase'>projets</h1>
          <div className='movelink bg-[#D3FD50] flex h-0 opacity-0 transition-all overflow-hidden absolute top-0'>
            <div className='moveX flex text-black  items-center'>
              <h2 className='whitespace-nowrap font-[bfont] text-[7vw] leading-[5.5vw] mt-[1.5vw] uppercase'>pour tout voir</h2>
              <div className='w-[15vw] shrink-0 h-[5vw] rounded-full overflow-hidden'>
                <img className='h-full w-full object-cover' src="/images/others/img1.png" alt="" />
              </div>
              <h2 className='whitespace-nowrap font-[bfont] text-[7vw] leading-[5.5vw] mt-[1.5vw] uppercase'>pour tout voir</h2>
              <div className='w-[15vw] shrink-0 h-[5vw] rounded-full overflow-hidden'>
                <img className='h-full w-full object-cover' src="/images/others/img2.jpg" alt="" />
              </div>
            </div>
            <div className='moveX flex text-black  items-center'>
              <h2 className='whitespace-nowrap font-[bfont] text-[7vw] leading-[5.5vw] mt-[1.5vw] uppercase'>pour tout voir</h2>
              <div className='w-[15vw] shrink-0 h-[5vw] rounded-full overflow-hidden'>
                <img className='h-full w-full object-cover' src="/images/others/img1.png" alt="" />
              </div>
              <h2 className='whitespace-nowrap font-[bfont] text-[7vw] leading-[5.5vw] mt-[1.5vw] uppercase'>pour tout voir</h2>
              <div className='w-[15vw] shrink-0 h-[5vw] rounded-full overflow-hidden'>
                <img className='h-full w-full object-cover' src="/images/others/img2.jpg" alt="" />
              </div>
            </div>
          </div>
        </div>

        <div onClick={()=>{navigate("/agence"); setNavOpen(false)}} className="link cursor-pointer w-full border-y border-white relative h-[7.2vw]">
          <h1 className='font-[bfont] text-[7vw] leading-[5.5vw] mt-[1.5vw] text-center uppercase'>agence</h1>
          <div className='movelink bg-[#D3FD50] flex h-0 opacity-0 transition-all overflow-hidden absolute top-0'>
            <div className='moveX flex text-black  items-center'>
              <h2 className='whitespace-nowrap font-[bfont] text-[7vw] leading-[5.5vw] mt-[1.5vw] uppercase'>pour tout voir</h2>
              <div className='w-[15vw] shrink-0 h-[5vw] rounded-full overflow-hidden'>
                <img className='h-full w-full object-cover' src="/images/others/img5.jpg" alt="" />
              </div>
              <h2 className='whitespace-nowrap font-[bfont] text-[7vw] leading-[5.5vw] mt-[1.5vw] uppercase'>pour tout voir</h2>
              <div className='w-[15vw] shrink-0 h-[5vw] rounded-full overflow-hidden'>
                <img className='h-full w-full object-cover' src="/images/others/img6.jpg" alt="" />
              </div>
            </div>
            <div className='moveX flex text-black  items-center'>
              <h2 className='whitespace-nowrap font-[bfont] text-[7vw] leading-[5.5vw] mt-[1.5vw] uppercase'>pour tout voir</h2>
              <div className='w-[15vw] shrink-0 h-[5vw] rounded-full overflow-hidden'>
                <img className='h-full w-full object-cover' src="/images/others/img5.jpg" alt="" />
              </div>
              <h2 className='whitespace-nowrap font-[bfont] text-[7vw] leading-[5.5vw] mt-[1.5vw] uppercase'>pour tout voir</h2>
              <div className='w-[15vw] shrink-0 h-[5vw] rounded-full overflow-hidden'>
                <img className='h-full w-full object-cover' src="/images/others/img6.jpg" alt="" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default FullScreenNav