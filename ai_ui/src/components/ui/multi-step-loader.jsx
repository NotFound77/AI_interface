import React, { useEffect, useState } from 'react'
import { CheckCircle2, Circle } from 'lucide-react'

const MultiStepLoader = ({ steps = [], currentStep = 0, isComplete = false }) => {
  return (
    <>
      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .step-item {
          animation: slideInUp 0.5s ease-out forwards;
        }
      `}</style>
      <div className="w-full space-y-3 px-4 py-4">
        <h3 className="text-[12px] font-semibold text-gray-300 mb-4">Processing...</h3>
        {steps.map((step, index) => {
          const isCompleted = index < currentStep
          const isActive = index === currentStep
          
          return (
            <div
              key={index}
              className="step-item flex items-center gap-3"
              style={{ animationDelay: `${index * 0.1}s`,padding:"0.3rem" }}
            >
              {isCompleted ? (
                <CheckCircle2 className="w-5 h-5 text-white flex-shrink-0" />
              ) : isActive ? (
                <div className="w-5 h-5 border-2 border-white border-t-white rounded-full animate-spin flex-shrink-0" />
              ) : (
                <Circle className="w-5 h-5 text-gray-700 flex-shrink-0" />
              )}
              <span
                className={`text-sm transition-colors ${
                  isCompleted
                    ? 'text-gray-300 line-through'
                    : isActive
                      ? 'text-white font-medium'
                      : 'text-gray-500'
                }`}
              >
                {step}
              </span>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default MultiStepLoader
