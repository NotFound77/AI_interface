import React, { useState, useEffect } from 'react'
import { StarBorder } from './ui/star-border'
import LoadingDots from './ui/loading-dots'
import MultiStepLoader from './ui/multi-step-loader'
import Terminal from './ui/terminal'
import ShimmerImage from './ui/shimmer-image'

const ChatResponse = ({
  isThinking = false,
  thinkingSteps = [
    'Searching the web...',
    'Reading sources...',
    'Checking browser context...',
    'Building response...',
  ],
  currentStep = 0,
  sources = [],
  todoList = [],
  finalResponse = '',
  responseImage = null,
  isStreaming = false,
}) => {
  const [showSources, setShowSources] = useState(false)

  useEffect(() => {
    if (!isThinking && currentStep > 0) {
      setShowSources(true)
    }
  }, [isThinking, currentStep])

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .fade-in-up {
          animation: fadeInUp 0.6s ease-out;
        }
      `}</style>

      {/* STEP 1: AI is Thinking Block */}
      {isThinking && (
        <StarBorder className="fade-in-up mb-6 w-fit bg-stone-900/50">
          <div className="flex items-center gap-4">
            <span className="text-blue-400 font-bold">AI is thinking</span>
            <LoadingDots size="md" />
          </div>
        </StarBorder>
      )}

      {/* STEP 2: Multi-Step Loader with Sources and To-Do */}
      {isThinking && currentStep > 0 && (
        <div className="fade-in-up mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Multi-Step Loader */}
          <div className="md:col-span-1 bg-stone-800 rounded-lg border border-stone-700 overflow-hidden">
            <MultiStepLoader
              steps={thinkingSteps}
              currentStep={currentStep}
              isComplete={!isThinking}
            />
          </div>

          {/* Sources Panel */}
          {sources.length > 0 && (
            <div className="md:col-span-1 bg-stone-800 rounded-lg border border-stone-700 p-4">
              <h3 className="text-sm font-semibold text-white mb-3">Sources</h3>
              <div className="space-y-2 max-h-[300px] overflow-y-auto">
                {sources.map((source, idx) => (
                  <div
                    key={idx}
                    className="p-2 bg-black/50 rounded border border-stone-600 hover:border-blue-500 transition-colors cursor-pointer group"
                  >
                    <p className="text-xs text-gray-300 group-hover:text-blue-400 transition-colors truncate">
                      {source.title || `Source ${idx + 1}`}
                    </p>
                    {source.url && (
                      <p className="text-xs text-gray-500 truncate mt-1">{source.url}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* To-Do Checklist */}
          {todoList.length > 0 && (
            <div className="md:col-span-1 bg-stone-800 rounded-lg border border-stone-700 p-4">
              <h3 className="text-sm font-semibold text-white mb-3">Steps</h3>
              <div className="space-y-2">
                {todoList.map((todo, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 p-2 bg-black/50 rounded border border-stone-600"
                  >
                    <input
                      type="checkbox"
                      checked={todo.completed || false}
                      readOnly
                      className="mt-1 w-4 h-4 rounded border-gray-600 bg-stone-900 cursor-not-allowed"
                    />
                    <span
                      className={`text-xs ${
                        todo.completed
                          ? 'text-gray-500 line-through'
                          : 'text-gray-200'
                      }`}
                    >
                      {todo.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* STEP 3: Final Response */}
      {!isThinking && finalResponse && (
        <div className="fade-in-up space-y-4">
          {/* Terminal Response */}
          <Terminal content={finalResponse} isStreaming={isStreaming} />

          {/* Image Response */}
          {responseImage && (
            <div className="mt-4">
              <ShimmerImage src={responseImage} />
            </div>
          )}
        </div>
      )}
    </>
  )
}

export default ChatResponse
