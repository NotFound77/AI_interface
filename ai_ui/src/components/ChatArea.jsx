import React, { useRef } from 'react'
import ChatMessage from './ChatMessage'

const ChatArea = ({
  messages = [],
  thinkingSteps = [
    'Searching the web...',
    'Reading sources...',
    'Checking browser context...',
    'Building response...',
  ],
  bottomRef,
}) => {
  const chatContainerRef = useRef(null)

  return (
    <div
      ref={chatContainerRef}
      className="flex-1 overflow-y-auto px-6 py-6 space-y-4 bg-black"
      style={{
        scrollBehavior: 'smooth',padding: '1.5rem',
      }}
    >
      {/* Empty state */}
      {messages.length === 0 && (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-white mb-2">
              Start a conversation
            </h2>
            <p className="text-gray-400">
              Send a message to begin chatting with AI
            </p>
          </div>
        </div>
      )}

      {/* Messages */}
      {messages.map((message) => (
        <ChatMessage
          key={message.id}
          message={message}
          thinkingSteps={thinkingSteps}
        />
      ))}

      {/* Scroll anchor */}
      <div ref={bottomRef} />
    </div>
  )
}

export default ChatArea
