import {ScrollSmoother} from "gsap/all"

const Navbar = () => {
    const handleLogoClick = ()=>{
        
    }
  return (
    <nav className="fixed top-0 left-0 z-50 md:p-9 p-3">
        <img src="/logo.svg"
         alt=""
         className="md:w-24 w-20 cursor-pointer"
         onClick={handleLogoClick}
         />
    </nav>
  )
}

export default Navbar
