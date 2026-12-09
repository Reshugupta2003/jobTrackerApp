import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../store/authSlice";
import { HugeiconsIcon } from '@hugeicons/react';
import {Button} from '../index.js'
import {
  Home09Icon,
  File02Icon,
  JobSearchIcon,
  Settings01Icon,
  Logout01Icon,
  ChromeIcon,
  CircleArrowLeftDoubleIcon,
  CircleArrowRightDoubleIcon
} from "@hugeicons/core-free-icons";
import Logo from "../Logo";

function Header({ isCollapsed, onToggleCollapsed }) {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [mobileOpenPath, setMobileOpenPath] = useState(null);
  const isMobileOpen = mobileOpenPath === location.pathname;

  useEffect(() => {
    const closeMobileMenuOnDesktop = () => {
      if (window.innerWidth >= 768) {
        setMobileOpenPath(null);
      }
    };

    window.addEventListener("resize", closeMobileMenuOnDesktop);
    return () => window.removeEventListener("resize", closeMobileMenuOnDesktop);
  }, []);

  const navItem = [
    {
      name: "Home",
      slug: "/",
      icon: Home09Icon,
    },
    {
      name: "Job Tracker",
      slug: "/jobs",
      icon: JobSearchIcon,
    },
    {
      name: "Resume Analyzer",
      slug: "/dashboard",
      icon: File02Icon,
    },
    {
      name: "Extension",
      slug: "/extension",
      icon: ChromeIcon,
    }
  ];

  const bottomNavItem = [
    {
      name: "Setting",
      slug: "/feedback",
      icon: Settings01Icon,
    },
  ];

  const handleNavigation = (slug) => {
    setMobileOpenPath(null);
    navigate(slug);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/pre-login");
  };

  return (
    <>
      <Button
        type="button"
        className="fixed left-3.5 top-3.5 z-35 inline-flex h-9.5 w-9.5 items-center justify-center rounded-[10px] border border-slate-600/30 bg-gray-900 text-white shadow-lg transition hover:border-blue-600 hover:b md:hidden hover:border-2"
        aria-label="Open navigation"
        aria-expanded={isMobileOpen}
        onClick={() => setMobileOpenPath(location.pathname)}
      >
       <HugeiconsIcon icon={CircleArrowRightDoubleIcon} size={22} />
      </Button>

      {isMobileOpen && (
        <Button
          type="button"
          className="fixed h-full w-full z-39 border-0 bg-slate-900/20 backdrop-blur-xs md:hidden"
          aria-label="Close navigation"
          onClick={() => setMobileOpenPath(null)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex ${
          isCollapsed ? "w-19" : "w-65"
        } max-md:w-[min(280px,calc(100vw-56px))] max-md:-translate-x-full max-md:invisible ${
          isMobileOpen ? "max-md:translate-x-0 max-md:visible" : ""
        } h-screen min-h-screen flex-col overflow-y-auto border-r border-slate-400/10 px-3 py-4 text-slate-100 shadow-[12px_0_32px_rgba(15,23,42,0.12)] transition-[width,transform] duration-300 ease-in-out bg-[rgb(12_18_36)] md:sticky md:top-0 md:bottom-auto md:z-auto md:visible md:translate-x-0 md:self-start`}
      >
        <nav className="flex h-full flex-col" aria-label="Main navigation">
          <div className={`mb-4.5 flex min-h-14 items-center justify-between border-b border-slate-400/10 px-1 pb-3 pt-1 ${
            isCollapsed ? "md:justify-center" : ""
          }`}>
            <button
              type="button"
              className={`flex min-w-0 items-center gap-2.5 bg-transparent text-inherit ${
                isCollapsed ? "md:hidden" : ""
              }`}
              onClick={() => handleNavigation("/")}
              aria-label="Go to dashboard"
            >
              <Logo />
              <span className="whitespace-nowrap text-[17px] font-bold tracking-tight">JobTracker</span>
            </button>
            <button
              type="button"
              className="inline-flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] border border-slate-400/15 bg-white/4 text-slate-300 transition hover:border-blue-400/35 hover:bg-blue-500/15 hover:text-white"
              aria-label={isMobileOpen ? "Close navigation" : isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() => {
                if (isMobileOpen) {
                  setMobileOpenPath(null);
                } else {
                  onToggleCollapsed();
                }
              }}
            >
              <HugeiconsIcon icon={isCollapsed ? CircleArrowRightDoubleIcon  : CircleArrowLeftDoubleIcon } size={19} />
            </button>
          </div>

          <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
            {navItem.map((item) => {
              const isActive = location.pathname === item.slug;

              return (
                <li key={item.name}>
                  <button
                    type="button"
                    onClick={() => handleNavigation(item.slug)}
                    className={`relative flex h-11.5 w-full items-center gap-3 overflow-hidden rounded-[11px] border px-3 text-left text-sm font-semibold transition duration-200 hover:translate-x-0.5 hover:bg-white/6 hover:text-white ${
                      isCollapsed ? "md:justify-center md:px-0" : ""
                    } ${
                      isActive
                        ? "border-blue-400/20 bg-linear-to-r from-blue-600/30 to-blue-600/10 text-white before:absolute before:left-0 before:h-6 before:w-0.75 before:rounded-r before:bg-blue-400 before:shadow-[0_0_14px_rgba(96,165,250,0.72)]"
                        : "border-transparent bg-transparent text-slate-300"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                    title={isCollapsed ? item.name : undefined}
                  >
                    <span className="flex w-5.5 shrink-0 items-center justify-center">
                      <HugeiconsIcon
                        icon={item.icon}
                        size={20}
                        strokeWidth={1.7}
                      />
                    </span>
                    <span className={`whitespace-nowrap transition-opacity duration-150 ${
                      isCollapsed ? "md:pointer-events-none md:w-0 md:opacity-0" : ""
                    }`}>{item.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <ul className="mt-auto m-0 flex list-none flex-col gap-1.5 border-t border-slate-400/10 pt-3.5 p-0">
            {bottomNavItem.map((item) => (
              <li key={item.name}>
                <button
                  type="button"
                  onClick={() => handleNavigation(item.slug)}
                  className={`relative flex h-11.5 w-full items-center gap-3 overflow-hidden rounded-[11px] border px-3 text-left text-sm font-semibold transition duration-200 hover:translate-x-0.5 hover:bg-white/6 hover:text-white ${
                    isCollapsed ? "md:justify-center md:px-0" : ""
                  } ${
                    location.pathname === item.slug
                      ? "border-blue-400/20 bg-linear-to-r from-blue-600/30 to-blue-600/10 text-white before:absolute before:left-0 before:h-6 before:w-0.75 before:rounded-r before:bg-blue-400"
                      : "border-transparent bg-transparent text-slate-300"
                  }`}
                  title={isCollapsed ? item.name : undefined}
                >
                  <span className="flex w-5.5 shrink-0 items-center justify-center">
                    <HugeiconsIcon icon={item.icon} size={20} strokeWidth={1.7} />
                  </span>
                  <span className={`whitespace-nowrap transition-opacity duration-150 ${
                    isCollapsed ? "md:pointer-events-none md:w-0 md:opacity-0" : ""
                  }`}>{item.name}</span>
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={handleLogout}
                className={`flex h-11.5 w-full items-center gap-3 overflow-hidden rounded-[11px] border border-transparent px-3 text-left text-sm font-semibold text-red-300 transition duration-200 hover:translate-x-0.5 hover:border-red-400/15 hover:bg-red-500/10 hover:text-red-200 ${
                  isCollapsed ? "md:justify-center md:px-0" : ""
                }`}
                title={isCollapsed ? "Logout" : undefined}
              >
                <span className="flex w-5.5 shrink-0 items-center justify-center">
                  <HugeiconsIcon icon={Logout01Icon} size={20} strokeWidth={1.7} />
                </span>
                <span className={`whitespace-nowrap transition-opacity duration-150 ${
                  isCollapsed ? "md:pointer-events-none md:w-0 md:opacity-0" : ""
                }`}>Logout</span>
              </button>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
}
export default Header

{/*
  1. aria-label : to give screen readers an accessible name when an element lacks visible text (mostly used with icon button)
    * Add aria-hidden="true" to decorative SVGs inside the button so screen readers don't try to read the SVG code.
  2. aria-expended :  tells (to screen readers) a collapsible element or grouping is currently open or closed
     * it takes only two value( true & false) and uses only with those element who have child element, which expend or close.
  3. max-md: — Applies the style only on screens smaller than Tailwind's md breakpoint (768px by default).
  4. inset-y-0: top-0 and bottom-0, it strach sidebar top to bottom fully
  5.  max-md:-translate-x-full : it is alone not enough , it is just send navbar to outside the viewport but The sidebar still exists visually and interactively outside the viewport. Its elements may still be reachable through keyboard navigation. that why we use this also - max-md: invisible.
  6. backdrop-blur-xs/sm/md/xl etc - blur to background
  7. overflow-y-auto : tells the browser to add a vertical scrollbar only when an element's content is taller than its container
  */}