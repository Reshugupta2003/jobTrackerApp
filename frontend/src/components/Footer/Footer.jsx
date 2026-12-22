
import { Link } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  GithubIcon,
  Linkedin01Icon,
  InstagramIcon,
} from "@hugeicons/core-free-icons";
import Logo from "../Logo";

function Footer() {

  // This is teach me whenever you need to apply same properties to multiple things, you can create an array of objects and then map through it to render the elements. This way, you can easily add or remove items without changing the structure of your code.
  const footerLinks = [
    {
      title: "Features",
      links: [
        { name: "Job Tracking", path: "/#features", isDisabled: true },
        { name: "Resume Analyzer", path: "/login", isDisabled: true },
        { name: "Chrome Extension", path: "/#how-it-works", isDisabled: true },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About us", path: "/AboutUs", isDisabled: false},
        { name: "Contact", path: "/contact", isDisabled: true },
        { name: "Feedback & Issue Reporting", path: "/feedback", isDisabled: false},
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Help Center", path: "/help", isDisabled: true },
        { name: "FAQs", path: "/faqs", isDisabled: true },
      ],
    },
  ];

  const socialLinks = [
    { icon: GithubIcon, url: "https://github.com/Reshugupta2003"},
    { icon: Linkedin01Icon, url: "https://www.linkedin.com/in/reshu-gupta-423030290/" },
    { icon: InstagramIcon, url: "https://www.instagram.com/harishparley/?hl=af" },
  ];

  return (
    <footer className="bg-white border-t border-slate-500 m-3">

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* Brand Section */}
          <div className="lg:col-span-2">

            {/* this send you to the home page */}
            <Link to="/" className="flex items-center gap-2 w-fit">

              <Logo />

              <span className="text-xl font-bold text-slate-900">
                jobTracker
              </span>

            </Link>

            <p className="mt-5 text-sm leading-7 text-slate-500 max-w-sm">
              Simplify your job search journey. Track applications,
              manage interviews, and stay organized with everything
              in one place.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-6">

              {/* we will not give index in our array, it will be generated automatically and here we use "a" instead Link because we are linking to external URLs */}
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-blue-600
                  transition-colors duration-200"
                  aria-label="Social media"
                >
                  <HugeiconsIcon icon={social.icon} size={21} />
                </a>
              ))}

            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>

              <h3 className="text-sm font-semibold text-slate-900 mb-5">
                {section.title}
              </h3>

              <ul className="space-y-3">
                {/* First time using nested map*/}
                {/* "tabIndex = -1" removes an element from the default keyboard Tab navigation order while still allowing it to receive focus programmatically via JavaScript (using .focus()) or by clicking on it. */}
                {section.links.map((link) => (
                  <li key={link.name}>

                    <Link
                      to={link.path}
                      className={`text-sm transition-colors duration-200 ${
                        link.isDisabled
                          ? "cursor-not-allowed text-slate-400"
                          : "text-slate-600 hover:text-black"
                      }`}
                      aria-disabled={link.isDisabled}
                      tabIndex={link.isDisabled ? -1 : undefined}
                      onClick={(e) => {
                        if (link.isDisabled) e.preventDefault();
                      }}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 pt-7 border-t border-slate-200
        flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} jobTracker. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Built to make your career journey easier.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;

{/*
  1. leading-7 : set line height to 1.75rem (28px)
  */}