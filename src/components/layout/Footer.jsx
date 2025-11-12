import React from 'react'

const Footer = () => {
  return (
     
     <footer className="w-full bg-gray-100 dark:bg-neutral-900 border-t border-gray-200 dark:border-neutral-800 py-6">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center gap-3">
        
        {/* Description */}
        <p className="text-gray-700 dark:text-gray-300 text-sm max-w-xl">
          Plixa is a simple web app built to explore movies, connect with people, and share your interests.
          Stay updated and connected with us on our social platforms below.
        </p>

        {/* Social Links */}
        <div className="flex gap-6 mt-2">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 text-sm"
          >
            GitHub
          </a>
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-pink-500 dark:text-gray-300 dark:hover:text-pink-400 text-sm"
          >
            Instagram
          </a>
          <a
            href="mailto:someone@gmail.com"
            className="text-gray-700 hover:text-red-500 dark:text-gray-300 dark:hover:text-red-400 text-sm"
          >
            Gmail
          </a>
        </div>

        {/* Copyright */}
        <p className="text-gray-500 dark:text-gray-400 text-xs mt-3">
          © {new Date().getFullYear()} <span className="font-semibold text-blue-600">Plixa</span>. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
