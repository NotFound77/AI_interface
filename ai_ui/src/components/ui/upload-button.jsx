"use client";

import { RippleButton } from "./ripple-button";

export const UploadButton = ({ onClick, files }) => {
  return (
    <div className="flex justify-center mt-2" style={{ backgroundColor: "#0c0c0c" }}>
      <RippleButton
        onClick={onClick}
        className="text-[7px] text-white font-extrabold border rounded-xs border-white transition-colors w-57 py-2"
        style={{
          backgroundColor: "blue",
          width: "5.25rem",
          padding: "0.3rem 0.5rem",
          marginTop: "0.5rem",
          borderRadius: "0.25rem",
          color: "white",
          fontWeight: "800",
          border:"0.5px solid #1f1f1f",
        }}
        rippleColor="rgba(255,255,255,0.7)"
        duration="600ms"
      >
        {files.length > 0 ? "ADD MORE FILES" : "CHOOSE FILES"}
      </RippleButton>
    </div>
  );
};
