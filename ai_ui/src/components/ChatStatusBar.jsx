import React from 'react';
import { useAppContext } from '../context/AppContext';

const ChatStatusBar = () => {
  const { selectedModel, selectedDataset, temperature } = useAppContext();

  return (
    <div className="bg-[#212020] border-b border-stone-800 px-4 py-2 flex items-center gap-4 text-xs font-medium tracking-wide w-fit"
    style={{ backgroundColor: '#212020',padding:"7px 16px",marginBottom:"0.5rem",marginLeft:"0.5rem",marginRight:"0.5rem",borderRadius:"0.25rem" }}>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          <span className="text-gray-400 uppercase">MODEL:</span>
          <span className="text-white uppercase">{selectedModel}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-gray-400 uppercase">DATA:</span>
          <span className="text-white uppercase">{selectedDataset || 'NONE'}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
          <span className="text-gray-400 uppercase">TEMP:</span>
          <span className="text-white">{temperature.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
};

export default ChatStatusBar;