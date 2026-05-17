import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const NavBar = () => {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <>
      {/* Navbar */}
      <div className="flex items-center justify-between h-14 bg-black border-b border-neutral-700 px-6"
        style={{ backgroundColor: '#0c0c0c', borderColor: '#1f1f1f' }}>
        
        {/* Left side - empty for now */}
        <div></div>

        {/* Right side - Profile Icon */}
        <div className="relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="w-10 h-10  rounded-full bg-linear-to-br from-gray-500 to-gray-600 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer shadow-lg overflow-hidden"
            style={{padding: '0.5rem',marginTop:"0.5 rem",marginBottom:"0.3rem",marginRight:"1rem",backgroundColor: '#1a1a1a', border: '1px solid #333' }}
          >
            <span className="text-white font-bold text-sm">U</span>
          </button>

          {/* Profile Dropdown */}
          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-64 bg-neutral-900 rounded-lg border border-neutral-700 shadow-xl z-50 overflow-hidden"
                style={{ backgroundColor: '#0c0c0c', borderColor: '#1f1f1f' }}
              >
                {/* Profile Header */}
                <div className="p-6 border-b border-neutral-700" style={{ borderColor: '#1f1f1f' }}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-8 h-8  rounded-full bg-linear-to-br from-gray-500 to-gray-600 flex items-center justify-center"
                    style={{backgroundColor: '#1a1a1a', border: '1px solid #333',marginLeft:'0.2rem' }}>
                      <span className="text-white font-bold text-lg">U</span>
                    </div>
                    <div
                    style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start',padding:"0.5rem" }}>
                      <p className="text-white font-bold">User Profile</p>
                      <p className="text-xs font-semibold text-gray-400">user@example.com</p>
                    </div>
                  </div>
                </div>

                {/* Profile Menu Items */}
                <div className="p-2 font-semibold"
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'stretch',fontSize:'0.9rem',color:'#cbd5e1',padding:"0.5rem" }}>
                  <button className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-neutral-800 rounded transition-colors">
                    Account Settings
                  </button>
                  <button className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-neutral-800 rounded transition-colors">
                    Preferences
                  </button>
                  <button className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-neutral-800 rounded transition-colors">
                    Help & Support
                  </button>
                </div>

                {/* Logout */}
                <div className="p-2 border-t border-neutral-700" style={{ borderColor: '#1f1f1f',display:"flex", justifyContent:"center",alignItems:"center" }}>
                  <button className="w-15 text-left px-4 py-2 text-sm font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded transition-colors"
                  style={{ display:'flex', justifyContent: 'center', alignItems:'center', padding: '0.25rem 0.5rem',marginBlock:"0.3rem",marginLeft:'0.2rem'}}>
                    Logout
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Backdrop to close profile menu */}
      {showProfile && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowProfile(false)}
        />
      )}
    </>
  );
};

export default NavBar;
