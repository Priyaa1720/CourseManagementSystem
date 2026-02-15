import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-slate-800 text-gray-300 mt-10">
      
      {/* Main Footer */}
      <div className="max-w-xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div>
          <h2 className="text-xl font-bold text-white mb-2">CourseApp</h2>
          <p className="text-sm">
            Learn new skills with high quality courses anytime, anywhere.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-white">Courses</Link></li>
            <li><Link to="/login" className="hover:text-white">Login</Link></li>
            <li><Link to="/signup" className="hover:text-white">Sign Up</Link></li>
            <li><Link to="/cart" className="hover:text-white">Cart</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <p className="text-sm">support@courseapp.com</p>
          <p className="text-sm">+91 98765 43210</p>
        </div>

      </div>

      {/* Bottom Footer (Less Width + Different Color) */}
      <div className="bg-slate-900">
        <div className="max-w-4xl mx-auto text-center py-3 text-sm text-gray-400 rounded-t-lg">
          © {new Date().getFullYear()} CourseApp. All rights reserved.
        </div>
      </div>

    </footer>
  )
}

export default Footer
