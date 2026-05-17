import React from 'react'

const LoadingDots = ({ size = 'md' }) => {
  const dotSizes = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-3 h-3',
  }

  const dotSize = dotSizes[size] || dotSizes.md

  return (
    <>
      <style>{`
        @keyframes pulse-dot {
          0%, 20%, 50%, 80%, 100% {
            opacity: 1;
          }
          40% {
            opacity: 0.5;
          }
          60% {
            opacity: 0.3;
          }
        }
        .dot-pulse {
          animation: pulse-dot 1.4s infinite;
        }
        .dot-1 {
          animation-delay: 0s;
        }
        .dot-2 {
          animation-delay: 0.2s;
        }
        .dot-3 {
          animation-delay: 0.4s;
        }
      `}</style>
      <div className="flex items-center gap-1">
        <div className={`${dotSize} rounded-full bg-white dot-pulse dot-1`} />
        <div className={`${dotSize} rounded-full bg-white dot-pulse dot-2`} />
        <div className={`${dotSize} rounded-full bg-white dot-pulse dot-3`} />
      </div>
    </>
  )
}

export default LoadingDots
