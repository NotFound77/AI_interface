import React from 'react';
import './ui/sidebar.css';
import { Cpu } from 'lucide-react';
import { Database } from 'lucide-react';
import FileUploadDemo from '@/components/file-upload-demo';
import { useAppContext } from '../context/AppContext';

const Sidebar = () => {
  const { selectedModel, setSelectedModel, selectedDataset, setSelectedDataset } = useAppContext();

  return (
    <div className="sidebar">
      
      
      <div className="model-container" >
        <label htmlFor="model-select" style={{ marginBottom: "5px", display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <Cpu size={20} />
          <span>ACTIVE MODEL</span>
        </label>
        <select id="model-select" className="model-select" value={selectedModel} onChange={(e) => setSelectedModel(e.target.value)}>
          <option>gpt-4</option>
          <option>gpt-3.5</option>
          <option>gpt-neo</option>
        </select>
        <br/>
        
      </div>

      {/* file upload section below model selection */}
      <div className="upload-container">
        <label style={{ marginBottom: "5px", display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <Database size={18} />
          <span>DATASET</span>
        </label>
        <FileUploadDemo />
      </div>
    </div>
  );
};

export default Sidebar;