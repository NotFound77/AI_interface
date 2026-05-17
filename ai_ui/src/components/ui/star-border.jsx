import React from 'react'
import { cn } from '@/lib/utils'

const StarBorder = React.forwardRef(
  ({ children, className, ...props }, ref) => {
    return (
      <>
        <style>{`
          @keyframes starBorderAnimation {
            0% {
              background-position: 0% 50%;
              box-shadow: 0 0 10px rgba(59, 130, 246, 0.3), 
                          0 0 20px rgba(59, 130, 246, 0.2);
            }
            50% {
              background-position: 100% 50%;
              box-shadow: 0 0 20px rgba(59, 130, 246, 0.6),
                          0 0 30px rgba(59, 130, 246, 0.3),
                          0 0 40px rgba(59, 130, 246, 0.2);
            }
            100% {
              background-position: 0% 50%;
              box-shadow: 0 0 10px rgba(59, 130, 246, 0.3),
                          0 0 20px rgba(59, 130, 246, 0.2);
            }
          }
          
          @keyframes starBorderShine {
            0%, 100% {
              opacity: 0.3;
            }
            50% {
              opacity: 1;
            }
          }
          
          .star-border {
            position: relative;
            background: linear-gradient(
              90deg,
              rgba(59, 130, 246, 0.1) 0%,
              rgba(59, 130, 246, 0.05) 50%,
              rgba(59, 130, 246, 0.1) 100%
            );
            background-size: 200% 200%;
            animation: starBorderAnimation 4s ease-in-out infinite;
            border: 1px solid rgba(59, 130, 246, 0.3);
          }

          .star-border::before {
            content: '';
            position: absolute;
            top: -1px;
            left: -1px;
            right: -1px;
            bottom: -1px;
            background: linear-gradient(
              90deg,
              transparent,
              rgba(59, 130, 246, 0.3),
              transparent
            );
            animation: starBorderShine 3s ease-in-out infinite;
            border-radius: inherit;
            pointer-events: none;
            z-index: 0;
          }

          .star-border-content {
            position: relative;
            z-index: 1;
          }
        `}</style>
        <div
          ref={ref}
          className={cn('star-border rounded-lg p-4', className)}
          {...props}
        >
          <div className="star-border-content">
            {children}
          </div>
        </div>
      </>
    )
  }
)

StarBorder.displayName = 'StarBorder'

export { StarBorder }
