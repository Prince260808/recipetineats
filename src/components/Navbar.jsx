import React from 'react'
import { Link } from 'react-router-dom'
import logo from "../assets/images/logo.png";


const Navbar = ({ like, searchFood, setSearchFood, theme, setTheme }) => {
  return (
    <div>
      <header className='shadow-xl bg-white'>
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row sm:items-center gap-10 ms-auto">

          <div className='flex gap-3'>
            <img src={logo} className='w-20'/>
            <p className='font-bold text-3xl mt-4 text-blue-950'>
              recipe<span className='text-[#f2796c]'>tin</span>eats
            </p>
          </div>

          <input
            type="search"
            placeholder="Search Recipe"
            className="w-full sm:w-100 h-10 px-3 text-sm border border-gray-300 rounded-3xl outline-none ms-5"
            value={searchFood}
            onChange={(e)=> setSearchFood(e.target.value)}
          />

          <nav className='flex flex-wrap gap-3 sm:gap-5 font-semibold text-[18px] items-center'>
            <i className="fa-brands fa-facebook ms-4 hover:text-blue-950"></i>
            <i className="fa-brands fa-instagram ms-4 hover:text-blue-950"></i>
            <i className="fa-brands fa-square-youtube ms-4 hover:text-blue-950"></i>

            <Link to="/favourite" className="relative inline-block">
              <i className="fa-regular fa-heart text-xl hover:text-blue-950"></i>

              {like.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
                  {like.length}
                </span>
              )}
            </Link>

            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="text-2xl ms-3"
            >
              {theme === "light"
                ? <i className="fa-solid fa-moon"></i>
                : <i className="fa-solid fa-sun"></i>
              }
            </button>
          </nav>

        </div>
      </header>
    </div>
  )
}

export default Navbar;
