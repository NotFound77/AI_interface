import React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const animatedShinyTextVariants = cva(
  'animate-shiny relative inline-flex h-full w-full justify-center rounded-lg border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 bg-[length:200%_100%] px-4 py-2 font-medium text-white',
  {
    variants: {
      variant: {
        default: 'text-sm',
        lg: 'text-lg',
        xl: 'text-xl',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

const AnimatedShinyText = React.forwardRef(
  ({ children, variant, className, ...props }, ref) => {
    return (
      <>
        <style>{`
          @keyframes shiny {
            0% {
              background-position: -200% center;
            }
            100% {
              background-position: 200% center;
            }
          }
          .animate-shiny {
            animation: shiny 3s infinite;
          }
        `}</style>
        <span
          ref={ref}
          className={cn(animatedShinyTextVariants({ variant, className }))}
          {...props}
        >
          {children}
        </span>
      </>
    )
  },
)

AnimatedShinyText.displayName = 'AnimatedShinyText'

export { AnimatedShinyText, animatedShinyTextVariants }
