import React from 'react'

const ShimmerImage = ({ src, alt = 'AI Generated Image' }) => {
  return (
    <>
      <style>{`
        @keyframes shimmerFlow {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }
        .shimmer-border {
          background: linear-gradient(
            90deg,
            rgba(59, 130, 246, 0.1) 0%,
            rgba(59, 130, 246, 0.5) 50%,
            rgba(59, 130, 246, 0.1) 100%
          );
          background-size: 1000px 100%;
          animation: shimmerFlow 3s infinite;
        }
        @keyframes cardGlow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.3), inset 0 0 20px rgba(59, 130, 246, 0.1);
          }
          50% {
            box-shadow: 0 0 40px rgba(59, 130, 246, 0.6), inset 0 0 40px rgba(59, 130, 246, 0.2);
          }
        }
        .shimmer-card {
          animation: cardGlow 2s ease-in-out infinite;
        }
      `}</style>
      <div className="w-full shimmer-card border-2 border-blue-400 rounded-lg p-4 overflow-hidden bg-black/50">
        <div className="relative rounded-lg overflow-hidden">
          <div className="shimmer-border absolute inset-0 pointer-events-none rounded-lg" />
          <img
            src={src}
            alt={alt}
            className="w-full h-auto rounded-lg relative z-10 block"
          />
        </div>
        <div className="mt-2 text-xs text-blue-400 text-center">AI Generated</div>
      </div>
    </>
  )
}

export default ShimmerImage
