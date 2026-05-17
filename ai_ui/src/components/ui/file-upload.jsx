 "use client";
// utility to merge Tailwind class names
import { cn } from "@/lib/utils";
// React hooks
import React, { useRef, useState } from "react";
// motion library for animations
import { motion } from "motion/react";
// upload icon
import { IconUpload, IconFile, IconPhotoCircle, IconVideo, IconX, IconTrash } from "@tabler/icons-react";
// drag & drop handling
import { useDropzone } from "react-dropzone";
import { SlidersHorizontal } from 'lucide-react';
import { useAppContext } from "../../context/AppContext";

// animation variants used for the drop indicator
const mainVariant = {
  initial: {
    x: 0,
    y: 0,
  },
  animate: {
    x: 20,
    y: -20,
    opacity: 0.9,
  },
};

// Helper to format file size nicely
const formatFileSize = (bytes) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

// Helper to determine icon based on file type
const getFileIcon = (type) => {
  if (type.startsWith("image/")) return <IconPhotoCircle className="h-5 w-5 text-indigo-500" />;
  if (type.startsWith("video/")) return <IconVideo className="h-5 w-5 text-pink-500" />;
  return <IconFile className="h-5 w-5 text-neutral-500 dark:text-neutral-400" />;
};

// FileUpload component renders drag/drop area plus file list
export const FileUpload = ({
  onChange
}) => {
  const [files, setFiles] = useState([]);
  const [selectedFileIndex, setSelectedFileIndex] = useState(null);
  const [ripples, setRipples] = useState([]);
  const fileInputRef = useRef(null);
  const dropzoneRef = useRef(null);
  const { temperature, setTemperature, setSelectedDataset } = useAppContext();

  // Ensure ripple keyframes exist
  React.useEffect(() => {
    if (!document.getElementById('file-upload-ripple-keyframes')) {
      const style = document.createElement('style');
      style.id = 'file-upload-ripple-keyframes';
      style.textContent = `@keyframes rippling {0%{opacity:0.6;transform:scale(0);}100%{opacity:0;transform:scale(1);}}`;
      document.head.appendChild(style);
    }
  }, []);

  // Ensure custom scrollbar styles exist
  React.useEffect(() => {
    if (!document.getElementById('file-list-scrollbar-styles')) {
      const style = document.createElement('style');
      style.id = 'file-list-scrollbar-styles';
      style.textContent = `
        .file-list-scrollable::-webkit-scrollbar {
          width: 1px;
        }
        .file-list-scrollable::-webkit-scrollbar-track {
          background: transparent;
        }
        .file-list-scrollable::-webkit-scrollbar-thumb {
          background: #1f1f1f;
          border-radius: 0.25rem;
        }
        .file-list-scrollable::-webkit-scrollbar-thumb:hover {
          background: #2f2f2f;
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  const createRipple = (event) => {
    const element = dropzoneRef.current;
    if (!element) return;
    
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    const newRipple = { x, y, size, key: Date.now() };
    setRipples((prevRipples) => [...prevRipples, newRipple]);
  };

  React.useEffect(() => {
    if (ripples.length > 0) {
      const lastRipple = ripples[ripples.length - 1];
      const timeout = setTimeout(() => {
        setRipples((prevRipples) =>
          prevRipples.filter((ripple) => ripple.key !== lastRipple.key)
        );
      }, 600);
      return () => clearTimeout(timeout);
    }
  }, [ripples]);

  // append newly selected files to state and call callback
  const handleFileChange = (newFiles) => {
    setFiles((prevFiles) => [...prevFiles, ...newFiles]);
    onChange && onChange(newFiles);
  };

  // programmatically trigger hidden file input and create ripple effect
  const handleClick = (event) => {
    createRipple(event);
    fileInputRef.current?.click();
  };

  const removeFile = (index) => {
    setFiles((prev) => {
      const updated = prev.filter((_, i) => i !== index);
      if (selectedFileIndex === index) {
        setSelectedFileIndex(null);
        setSelectedDataset('');
      }
      onChange && onChange(updated);
      return updated;
    });
  };

  const handleFileSelect = (index) => {
    setSelectedFileIndex(index);
    setSelectedDataset(files[index].name);
  };

  // settings panel state
  const [topP, setTopP] = useState(0.5);
  const [seed, setSeed] = useState("");
  const [tone, setTone] = useState("Professional");

  // configure dropzone for multiple files
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: true,
    noClick: true,
    onDrop: handleFileChange,
    onDropRejected: (error) => {
      console.log(error);
    },
  });
//upload section with file list above and upload button at bottom; uses motion for animations and Tailwind for styling
  return (
  <div className="w-full bg-white dark:bg-black"
    style={{
      backgroundColor: "#0c0c0c",
      }}>

    {/* Drag & Drop Container - Always Visible */}
    <motion.div
      ref={dropzoneRef}
      {...getRootProps()}
      onClick={handleClick}
      whileHover="animate"
      style={{ backgroundColor:"black" ,border:"0.5px solid #1f1f1f",}}
      className={cn(
        "group/file relative flex flex-col items-center justify-center w-full cursor-pointer overflow-hidden p-4 bg-white dark:bg-gray-100 rounded h-26"
      )}>
    
      <input
        {...getInputProps()}
        ref={fileInputRef}
        type="file"
        multiple
        onChange={(e) =>
          handleFileChange(Array.from(e.target.files || []))
        }
        className="hidden"
      />

      {/* Drag Area - Always Visible */}
      <div className="flex flex-col items-center justify-center w-full gap-2">
        <motion.div
          variants={mainVariant}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
          }}
          className="flex items-center justify-center rounded-full"
          style={{ width: "3rem", height: "3rem", padding: "0.5rem", backgroundColor: "#0c0c0c",  }}
        >
          <IconUpload className="h-10 w-10 text-neutral-400 dark:text-neutral-400" />
        </motion.div>

        <p className="text-[9px] font-bold text-neutral-400 dark:text-neutral-300 text-center">
          {isDragActive ? "DROP FILES HERE" : "CLICK OR DRAG TO UPLOAD"}
        </p>
      </div>

      {/* Ripple Effect Container */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded">
        {ripples.map((ripple) => (
          <span
            key={ripple.key}
            className="absolute rounded-full"
            style={{
              width: `${ripple.size}px`,
              height: `${ripple.size}px`,
              top: `${ripple.y}px`,
              left: `${ripple.x}px`,
              backgroundColor: "rgba(255, 255, 255, 0.6)",
              animation: `rippling 600ms ease-out`,
            }}
          />
        ))}
      </div>
    </motion.div>
<br/>
    {/* Scrollable Files List */}
    {files.length > 0 && (
      <div className="w-full mt-4 px-3">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[12px] font-bolder text-neutral-500">FILES ({files.length})</span>
        </div>
        <div className="file-list-scrollable overflow-y-auto bg-neutral-900 rounded-lg border border-neutral-700 p-2" style={{ minHeight: `${files.length * 10}px`, maxHeight: "80px" }}>
          <div className="flex flex-col gap-2">
            {files.map((file, idx) => (
              <motion.div
                key={"file" + idx}
                layoutId={"file-upload-" + idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => handleFileSelect(idx)}
                style={{
                  backgroundColor: selectedFileIndex === idx ? "#1f1f1f" : "#0c0c0c",
                }}
                className={cn(
                  "relative flex items-center px-3 py-2 shadow-sm text-xs transition-all cursor-pointer rounded border",
                  selectedFileIndex === idx
                    ? "border-neutral-500 bg-neutral-500/10"
                    : "border-neutral-700 hover:bg-neutral-600"
                )}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  {getFileIcon(file.type)}
                  <span className="truncate text-neutral-300 text-xs">
                    {file.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    )}
    
<br/>
    {/* Settings panel */}
    <div className="w-full max-w-57 mx-auto mt-4 bg-[#0c0c0c] p-4 rounded-lg flex flex-col gap-4"
    style={{ backgroundColor: "#0c0c0c" }}>
      <div className="flex items-center gap-2" style={{ backgroundColor: "#0c0c0c" }}>
        <SlidersHorizontal size={18} style={{ backgroundColor: "#0c0c0c" }} />
        <span className="text-[12px] font-bolder text-neutral-500" style={{ backgroundColor: "#0c0c0c" }}>TUNING</span>
      </div>
      {/* Temperature */}
      <div style={{ backgroundColor: "#0c0c0c", }}>
        <div className="flex items-center justify-between " style={{ backgroundColor: "#0c0c0c" }}>
          <span className="text-[12px] p-4 font-bolder text-neutral-500 " style={{backgroundColor:'#0c0c0c'}}>TEMPERATURE</span>
          <span className="ml-2 px-2 py-0.5 text-xs bg-gray-800 text-white rounded-full" style={{padding:"3px",fontWeight:"bold",backgroundColor:"#0c0c0c"}}>
            {temperature.toFixed(2)}
          </span>
        </div>
        <br/>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          className="w-full h-4 bg-gray-700 accent-neutral-700 rounded-lg cursor-pointer mt-1"
        />
      </div>

      {/* Top-P */}
      <div style={{ backgroundColor: "#0c0c0c" }}>
        <div className="flex items-center justify-between" style={{backgroundColor:'#0c0c0c'}}>
          <span className="text-[12px] font-bolder text-neutral-500" style={{backgroundColor:'#0c0c0c'}}>TOP‑P</span>
          <span className="ml-2 px-2 py-0.5 text-xs bg-gray-800 text-white rounded-full"style={{backgroundColor:'#0c0c0c'}}>
            {topP.toFixed(2)}
          </span>
        </div>
        <br/>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={topP}
          onChange={(e) => setTopP(parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-700 accent-neutral-700 rounded-lg cursor-pointer mt-1"
        />
      </div>

      {/* Seed */}
      <div className="flex flex-col" style={{ backgroundColor: "#0c0c0c" }}>
        <label className="text-[12px] font-bolder  text-neutral-500" style={{backgroundColor:'#0c0c0c',marginBottom:'10px'}}>SEED</label>
        <input
          type="text"
          value={seed}
          onChange={(e) => setSeed(e.target.value)}
          className="mt-1 w-full bg-[#0c0c0c] border border-gray-600 rounded px-2 py-1 text-[10px] text-white"
          style={{padding:"3px",fontWeight:"bold",border:"0.5px solid #1f1f1f",}}
        />
      </div>

      {/* Tone */}
      <div className="flex flex-col" style={{ backgroundColor: "#0c0c0c" }}>
        <label className="text-[12px] font-bolder bg-[#0c0c0c] text-neutral-500" style={{backgroundColor:'#0c0c0c',marginBottom:'10px'}}>TONE</label>
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className="mt-1 w-full bg-[#0c0c0c] border border-gray-600 rounded px-2 py-1 text-[11px] text-white"
          style={{padding:"3px",fontWeight:"bold",border:"0.5px solid #1f1f1f",}}
        >
          <option>Professional</option>
          <option>Casual</option>
          <option>Friendly</option>
          <option>Formal</option>
        </select>
      </div>
    </div>

  </div>
);
};

// decorative grid background pattern component (unused now)
export function GridPattern() {
  const columns = 41;
  const rows = 11;
  return (
    <div
      style={{ backgroundColor: "#0c0c0c" }}
      className="flex shrink-0 scale-105 flex-wrap items-center justify-center gap-x-px gap-y-px">
      {Array.from({ length: rows }).map((_, row) =>
        Array.from({ length: columns }).map((_, col) => {
          const index = row * columns + col;
          return (
            <div
              key={`${col}-${row}`}
              style={{ backgroundColor: "#0c0c0c" }}
              className={`flex h-10 w-10 shrink-0 rounded-xs`} />
          );
        }))}
    </div>
  );
}
