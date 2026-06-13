import React from "react";

const Footer = () => {
  return (
    <footer className="w-full px-6 md:px-16 lg:px-24 xl:px-32 overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between gap-10 py-10 border-b border-gray-500/30 items-start">
        <div className="max-w-96 shrink-0">
          <div className="h-[60px] flex items-center">
            <img
              src="/Resumify (2).svg"
              alt="Resumify"
              className="h-full w-auto scale-[4] origin-left"
            />
          </div>

          <p className="mt-6 text-sm text-gray-500">
            Resumify helps students and job seekers create clean resumes, improve them with AI, and check resume quality before applying.
          </p>

          <div className="flex items-center gap-2 mt-3 shrink-0">
            <a href="https://github.com/akanshakr2005-a11y" target="_blank" rel="noopener noreferrer" className="transition-transform duration-200 hover:scale-110">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="transition-colors duration-200">
                <path d="M7.5 15.833c-4.167 1.25-4.167-2.084-5.833-2.5m11.666 5v-3.225a2.8 2.8 0 0 0-.783-2.175c2.616-.292 5.366-1.283 5.366-5.833a4.53 4.53 0 0 0-1.25-3.125 4.22 4.22 0 0 0-.075-3.142s-.983-.292-3.258 1.233a11.15 11.15 0 0 0-5.833 0C5.225.541 4.242.833 4.242.833a4.22 4.22 0 0 0-.075 3.142 4.53 4.53 0 0 0-1.25 3.15c0 4.516 2.75 5.508 5.366 5.833a2.8 2.8 0 0 0-.783 2.15v3.225" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="hover:stroke-blue-500"/>
              </svg>
            </a>

            <a href="https://www.linkedin.com/in/akansha-sharma-6998553b0?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="transition-transform duration-200 hover:scale-110">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="transition-colors duration-200">
                <path d="M13.333 6.667a5 5 0 0 1 5 5V17.5H15v-5.833a1.667 1.667 0 0 0-3.334 0V17.5H8.333v-5.833a5 5 0 0 1 5-5M5 7.5H1.667v10H5zM3.333 5a1.667 1.667 0 1 0 0-3.333 1.667 1.667 0 0 0 0 3.333" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="hover:stroke-blue-500"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex justify-between gap-10 shrink-0">
          <div>
            <h2 className="font-semibold text-gray-900 mb-5">RESOURCES</h2>
            <ul className="text-sm text-gray-500 space-y-2">
              <li><a href="#guide">Beginner Guide</a></li>
              <li><a href="#templates">Templates</a></li>
              <li><a href="#features">AI Features</a></li>
              <li><a href="/app">Dashboard</a></li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-gray-900 mb-5">COMPANY</h2>
            <ul className="text-sm text-gray-500 space-y-2">
              <li><a href="#features">About</a></li>
              <li><a href="#testimonials">Reviews</a></li>
              <li><a href="/app/upload/existing">Upload Resume</a></li>
              <li><a href="/app/analyze/result">Analyze Resume</a></li>
            </ul>
          </div>
        </div>
      </div>

      <p className="py-4 text-center text-xs md:text-sm text-gray-500">
        Copyright 2026 ©{" "}
        <a
          href="/"
          className="transition-colors duration-200 hover:text-blue-600"
        >
          Resumify
        </a>. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
