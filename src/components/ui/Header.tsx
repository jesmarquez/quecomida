import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { useAuth } from "../../auth/store/AuthContext";


const styleActive = "transition-colors text-primary font-bold";
const styleInactive = "font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-colors";

export const Header = () => {
  const [isOpen, setOpen ] = useState(false);
  const { isAuthenticated, logout, getUsername } = useAuth();
  const navigate = useNavigate();
  
  const { pathname } = useLocation();
  const segments = pathname.split("/").filter(Boolean);
  const lastSegment = segments[segments.length - 1];

  const toggleDropDown = () => {
    setOpen(!isOpen);
  }

  const handleLogout = () => {
    logout();
    navigate('/auth?login');
  }

  // const onHandleLink = (whatLink: string)

  return (
  <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
    <div className="h-20 max-w-container-max mx-auto px-gutter flex items-center justify-between">
      <div className="flex items-center gap-md">
        <Link to="/">
        <img
          alt="Sazona Brand Logo"
          className="h-8 w-auto object-contain"
          src="https://res.cloudinary.com/dw0my0f6o/image/upload/v1796136449/food-marketplace/logo_small_ns9owv.png"
        />
        {/* <span className="font-headline-md text-headline-md text-primary tracking-tight">Sazona</span> */}
        </Link>
      </div>
      <nav className="hidden md:flex items-center gap-lg">
        { isAuthenticated() && (
          <>
          <Link to="/" className={ `${ lastSegment === undefined ? styleActive : styleInactive} `}>
            Discover Meals
          </Link>
          <Link to="/vendor/dashboard" className={ `${ lastSegment === 'dashboard' ? styleActive : styleInactive} `}>
            My Kitchen
          </Link>
          <Link to="/vendor/orders" className={ `${ lastSegment === 'orders' ? styleActive : styleInactive} `}>
            My Orders
          </Link>
          </>)
        }
      </nav>
      { isAuthenticated() && (
        <>
        <div className="flex items-center gap-sm">
          {/* <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors">shopping_basket</span> */}
          <div className="h-8 w-[1px] bg-outline-variant mx-xs" />
            <div className="relative">
              <img onClick={toggleDropDown}
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover border-2 border-primary cursor-pointer"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnMr86kBgT5PxszzeoBKBppSbaDLa-ABRKzTeMjMkbYozZQNq_UGyMQdxZKW_P1muYM95AwVqEJHEgeNp7Xbrpve3EQqKHxJNmxo_vScP3Vtea4IGZbgzyw-6KJLuX8WjRsYyjoVVQI65luYrFmuzymALmW5lhTr5sBuSr7c4rXw1v6IA6Diuq6q6ahAugAkceZ5t_sR6DJjW1DsAd0r652aTwzwBdieHgQFucMNwu2BHvFgHmWk2kow"
              />
              

              { isOpen && ( 
              <div
                className="absolute right-0 top-full mt-2 w-48 bg-surface rounded-xl shadow-md border border-outline-variant/30 py-1 z-50"
              >
                <div className="px-md py-sm border-b border-outline-variant/20">
                  <div
                    className="font-label-md text-label-md text-on-surface font-bold truncate"
                  >
                    {
                      getUsername()
                    }
                  </div>
                  <div
                    className="font-body-sm text-[10px] text-on-surface-variant truncate"
                  >
                    {
                      getUsername()
                    }
                  </div>
                </div>
                <a 
                  href="#"
                  onClick={ handleLogout }
                  className="flex items-center gap-2 px-md py-sm font-label-md text-label-md text-error hover:bg-error-container/20 transition-colors cursor-pointer"
                  ><span className="material-symbols-outlined text-[18px]"
                    >logout</span
                  ><span className="">Log Out</span></a
                >
              </div>)
              }
            </div>
        </div>
        </>)
      }
      {
        !isAuthenticated() && (
          <nav className="hidden md:flex items-center gap-lg">
            <Link className="font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-colors" to="/auth/login">
              Login
            </Link>
          </nav>
        )
      }
    </div>
  </header>
  )
}

