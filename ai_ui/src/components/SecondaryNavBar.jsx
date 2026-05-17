import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { History } from 'lucide-react';

const SecondaryNavBar = () => {
  const [showMemory, setShowMemory] = useState(false);
  const [chatHistory, setChatHistory] = useState([
    { id: 1, title: 'Chat about React', date: 'Today' },
    { id: 2, title: 'Learning JavaScript', date: 'Yesterday' },
    { id: 3, title: 'Debugging CSS issues', date: '2 days ago' },
    { id: 4, title: 'AI conversation', date: '3 days ago' },
    { id: 5, title: 'Project discussion', date: '1 week ago' },
  ]);

  return (
    <>
      {/* Secondary Navbar */}
      <div className="flex items-center justify-between h-12 bg-black border-b border-neutral-700 px-4"
        style={{ backgroundColor: '#0c0c0c', borderColor: '#1f1f1f' }}>
        
        {/* Left side - empty for now */}
        <div></div>

        {/* Right side - Memory Button */}
        <div className="relative">
          <button
            onClick={() => setShowMemory(!showMemory)}
            className="flex items-center gap-2 px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-bold rounded-lg transition-colors border border-neutral-700"
            style={{ backgroundColor: '#1a1a1a', borderColor: '#2a2a2a', padding: '0.25rem 0.5rem',marginRight:"1rem" }}
          >
            <History size={16} />
            <span>Memory</span>
          </button>

          {/* Memory Dropdown */}
          <AnimatePresence>
            {showMemory && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-72 bg-neutral-900 rounded-lg border border-neutral-700 shadow-xl z-50 overflow-hidden max-h-96 overflow-y-auto"
                style={{ backgroundColor: '#0c0c0c', borderColor: '#1f1f1f' }}
              >
                {/* Chat History List */}
                <div className="p-2">
                  {chatHistory.length > 0 ? (
                    chatHistory.map((chat) => (
                      <motion.button
                        key={chat.id}
                        whileHover={{ backgroundColor: '#1a1a1a' }}
                        className="w-full text-left px-4 py-3 rounded transition-colors border border-neutral-700 mb-2"
                        style={{ borderColor: '#2a2a2a',padding: '0.3rem 0.75rem' }}
                      >
                        <p className="text-gray-200 text-sm font-semibold truncate">{chat.title}</p>
                        <p className="text-gray-500 text-xs mt-1">{chat.date}</p>
                      </motion.button>
                    ))
                  ) : (
                    <div className="px-4 py-8 text-center">
                      <p className="text-gray-400 text-sm">No chat history yet</p>
                    </div>
                  )}
                </div>

                {/* Clear History Button */}
                {chatHistory.length > 0 && (
                  <div className="p-2 border-t border-neutral-700" style={{ borderColor: '#1f1f1f' }}
                  style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '0.5rem' }}>
                    <button
                      onClick={() => setChatHistory([])}
                      className=" w-25 text-center px-4 py-2 text-white bg-amber-700 hover:bg-amber-800 rounded transition-colors text-sm"
                      style={{ display:'flex', justifyContent: 'center', alignItems:'center', padding: '0.25rem 0.5rem',marginBlock:"0.3rem",marginLeft:'0.2rem'}}
                    >
                      Clear History
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Backdrop to close memory menu */}
      {showMemory && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowMemory(false)}
        />
      )}
    </>
  );
};

export default SecondaryNavBar;
