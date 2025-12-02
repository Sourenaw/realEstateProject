import { NavLink } from "react-router-dom"
import logoImage from "../../assets/images/z-logo-default-visual-refresh.svg"
import { MdMenu } from "react-icons/md";
import { useState } from "react";
import { HiPlusSmall } from "react-icons/hi2";
function Header(){
    const [menu , setMenu] = useState(false)

    const menuHandler = () => {
        if(menu == false){
            setMenu(true)
        }else{
            setMenu(false)
        }
    }

    return (
      <>
        <div className="h-20 w-full shadow">
          <div className="h-full w-full max-w-[1200px] flex items-center justify-between m-auto px-12">
            <div id="leftHeader" className="h-full">
              <ul className="hidden h-full items-center md:flex lg:flex xl:flex 2xl:flex gap-8">
                <li className="hover:text-blue-800 font-medium">
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "border rounded-lg p-2 text-blue-800" : ""
                    }
                    to="/"
                  >
                    Home
                  </NavLink>
                </li>
                <li className="hover:text-blue-800 font-medium">
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "border rounded-lg p-2 text-blue-800" : ""
                    }
                    to="/buy"
                  >
                    Buy
                  </NavLink>
                </li>
                <li className="hover:text-blue-800 font-medium">
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "border rounded-lg p-2 text-blue-800" : ""
                    }
                    to="/sell"
                  >
                    Sell
                  </NavLink>
                </li>
                <li className="hover:text-blue-800 font-medium">
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "border rounded-lg p-2 text-blue-800" : ""
                    }
                    to="/agent"
                  >
                    Find an agent
                  </NavLink>
                </li>
              </ul>
              <button
                onClick={menuHandler}
                className="h-full flex items-center justify-center md:hidden lg:hidden xl:hidden"
              >
                {menu ? (
                  <HiPlusSmall className="transform rotate-45" size="35px" />
                ) : (
                  <MdMenu size="30px" />
                )}
              </button>
            </div>
            <div id="rightHeader">
              <img src={logoImage} />
            </div>
          </div>
        </div>
        <ul
          className={`flex flex-col md:hidden lg:hidden xl:hidden 2xl:hidden h-full w-[70%] bg-white shadow-2xl px-12 py-6 fixed right-0 top-0 gap-3 transition duration-75 z-50 ${
            menu ? "translate-x-0" : "translate-x-[400%]"
          }`}
        >
          <li>
            <img src={logoImage} />
          </li>
          <hr className="mt-[18px] w-full" />
          <li className="hover:text-blue-800 font-medium">
            <NavLink
              className={({ isActive }) =>
                isActive ? "border-b text-blue-800" : ""
              }
              to="/"
            >
              Home
            </NavLink>
          </li>
          <li className="hover:text-blue-800 font-medium">
            <NavLink
              className={({ isActive }) =>
                isActive ? "border-b text-blue-800" : ""
              }
              to="/buy"
            >
              Buy
            </NavLink>
          </li>
          <li className="hover:text-blue-800 font-medium">
            <NavLink
              className={({ isActive }) =>
                isActive ? "border-b text-blue-800" : ""
              }
              to="/sell"
            >
              Sell
            </NavLink>
          </li>
          <li className="hover:text-blue-800 font-medium">
            <NavLink
              className={({ isActive }) =>
                isActive ? "border-b text-blue-800" : ""
              }
              to="/agent"
            >
              Find an agent
            </NavLink>
          </li>
        </ul>
      </>
    );
}
export default Header