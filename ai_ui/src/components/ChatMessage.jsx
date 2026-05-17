import React, { useEffect, useState } from 'react'
import { StarBorder } from './ui/star-border'
import LoadingDots from './ui/loading-dots'
import MultiStepLoader from './ui/multi-step-loader'
import ShimmerImage from './ui/shimmer-image'
import { Bot, ThumbsUp, ThumbsDown, RotateCcw } from 'lucide-react'

const ChatMessage = ({
  message = {
    id: '',
    role: 'user', // 'user' | 'ai'
    text: '',
    status: 'idle', // 'thinking' | 'sources' | 'response'
    currentStep: 0,
    lines: [],
    sources: [],
    todoList: [],
    image: null,
  },
  thinkingSteps = [
    'Searching the web...',
    'Reading sources...',
    'Checking browser context...',
    'Building response...',
  ],
}) => {
  const [displayedLines, setDisplayedLines] = useState([])
  const [feedback, setFeedback] = useState(null) // 'like' | 'dislike' | null

  // Animate line-by-line fade-in for response
  useEffect(() => {
    if (message.status === 'response' && message.lines.length > 0) {
      let index = 0
      const interval = setInterval(() => {
        if (index < message.lines.length) {
          setDisplayedLines(prev => [...prev, message.lines[index]])
          index++
        } else {
          clearInterval(interval)
        }
      }, 700) // 700ms: wait for 600ms animation + 100ms gap between lines

      return () => clearInterval(interval)
    }
  }, [message.status, message.lines])

  // User message - right-aligned blue bubble
  if (message.role === 'user') {
    return (
      <>
        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .message-bubble {
            animation: fadeIn 0.3s ease-in;
          }
        `}</style>
        <div className="flex justify-end mb-4">
          <div className="max-w-[70%] bg-[#4e564e6d] text-white rounded-[8px] px-4 py-3 message-bubble"
          style={{ border:"1px solid",borderColor:"#1c1c1c", padding: '0.5rem 0.75rem' }}>
            <p className="break-words text-sm">{message.text}</p>
          </div>
        </div>
      </>
    )
  }

  // AI message - left-aligned with avatar
  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .ai-message-block {
          animation: fadeInUp 0.4s ease-out;
        }
        @keyframes lineIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .response-line {
          animation: lineIn 0.6s ease-out forwards;
        }
      `}</style>

      <div className="flex gap-3 mb-4 ai-message-block">
        {/* AI Avatar */}
        <div className="shrink-0">
          <div className="w-8 h-8 rounded-full bg-linear-to-br from-[#524e4e] to-[#3e3c3c] flex items-center justify-center">
            <Bot size={18} className="text-white" />
          </div>
        </div>

        {/* Message Content */}
        <div className="max-w-[75%]">
          {/* STAGE 1: Thinking */}
          {message.status === 'thinking' && (
            <StarBorder className="bg-stone-900/30">
              <div className="flex items-center gap-3">
                <span className="text-white text-sm font-medium">AI is thinking</span>
                <LoadingDots size="sm" />
              </div>
            </StarBorder>
          )}

          {/* STAGE 2: Sources + Steps */}
          {message.status === 'sources' && (
            <div className="space-y-4">
              {/* Thinking line still visible */}
              <StarBorder className="w-fit bg-stone-900/30">
                <div className="flex items-center gap-3">
                  <span className="text-white text-sm font-medium">AI is thinking</span>
                  <LoadingDots size="sm" />
                </div>
              </StarBorder>

              {/* Multi-step loader + Sources + Todo */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Multi-Step Loader */}
                <div className="bg-stone-800/50 rounded-lg overflow-hidden" style={{ height: 'auto' }}>
                  <MultiStepLoader
                    steps={thinkingSteps}
                    currentStep={message.currentStep}
                    isComplete={false}
                  />
                </div>

                {/* Sources Panel */}
                {message.sources && message.sources.length > 0 && (
                  <div className="bg-stone-800/50 rounded-lg border border-stone-700 p-4" style={{ height: 'auto' }}>
                    <h3 className="text-[13px] font-semibold text-white mb-3 uppercase tracking-wide"
                    style={{padding:"0.8rem"}}>
                      Sources
                    </h3>
                    <div className="space-y-2 max-h-[180px] overflow-y-auto">
                      {message.sources.map((source, idx) => (
                        <div
                          key={idx}
                          className="p-2 bg-black/30 rounded border border-stone-600 hover:border-blue-400 transition-colors cursor-pointer group"
                          style={{ padding: '0.75rem' }}
                        >
                          <p className="text-xs text-gray-300 group-hover:text-blue-400 transition-colors truncate">
                            {source.title || `Source ${idx + 1}`}
                          </p>
                          {source.url && (
                            <p className="text-xs text-gray-500 truncate mt-1">
                              {source.url}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* To-Do Checklist */}
                {message.todoList && message.todoList.length > 0 && (
                  <div className="bg-stone-800/50 rounded-lg border border-stone-700 p-4" style={{ height: 'auto' }}>
                    <h3 className="text-[13px] font-semibold text-white mb-3 uppercase tracking-wide"
                    style={{padding:"0.8rem"}}>
                      Steps
                    </h3>
                    <div className="space-y-2">
                      {message.todoList.map((todo, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 p-2 bg-black/30 rounded border border-stone-600"
                          style={{ padding: '0.75rem' }}
                        >
                          <input
                            type="checkbox"
                            checked={todo.completed || false}
                            readOnly
                            className="mt-1 w-4 h-4 rounded border-gray-600 bg-stone-900 cursor-not-allowed shrink-0"
                          />
                          <span
                            className={`text-xs leading-tight ${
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
            </div>
          )}

          {/* STAGE 3: Response */}
          {message.status === 'response' && (
            <div className="space-y-3">
              {/* Render lines with fade-in */}
              {displayedLines.map((line, idx) => (
                <p
                  key={idx}
                  className="text-sm text-gray-200 leading-relaxed response-line wrap-break-word"
                >
                  {line}
                </p>
              ))}

              {/* Image if present */}
              {message.image && displayedLines.length === message.lines.length && (
                <div className="mt-4">
                  <ShimmerImage src={message.image} />
                </div>
              )}

              {/* Action buttons - Like, Dislike, Regenerate */}
              {displayedLines.length === message.lines.length && (
                <div className="flex gap-2 mt-4 pt-3 "
                style={{paddingTop: '0.5rem' }}>
                  <button
                    onClick={() => setFeedback(feedback === 'like' ? null : 'like')}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      feedback === 'like'
                        ? 'bg-green-500/20 text-green-400'
                        : 'text-gray-400 hover:bg-stone-800 hover:text-gray-200'
                    }`}
                    title="Like this response"
                  >
                    <ThumbsUp size={16} />
                  </button>
                  <button
                    onClick={() => setFeedback(feedback === 'dislike' ? null : 'dislike')}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      feedback === 'dislike'
                        ? 'bg-red-500/20 text-red-400'
                        : 'text-gray-400 hover:bg-stone-800 hover:text-gray-200'
                    }`}
                    title="Dislike this response"
                  >
                    <ThumbsDown size={16} />
                  </button>
                  <button
                    onClick={() => {
                      setFeedback(null)
                      // TODO: Handle regenerate action
                    }}
                    className="p-2 rounded-lg text-gray-400 hover:bg-stone-800 hover:text-gray-200 transition-all duration-200"
                    title="Regenerate response"
                  >
                    <RotateCcw size={16} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default ChatMessage
