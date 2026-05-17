import React, { useState, useRef, useEffect } from 'react'
import Sidebar from './components/sidebar'
import ChatStatusBar from './components/ChatStatusBar'
import NavBar from './components/NavBar'
import SecondaryNavBar from './components/SecondaryNavBar'
import ChatArea from './components/ChatArea'
import { Send } from 'lucide-react'
import { RippleButton } from './components/ui/ripple-button'

const LINE_HEIGHT = 5
const MIN_ROWS = 1
const MAX_ROWS = 4

// Generate a simple UUID
const generateId = () => {
  return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Response text split into lines
const getResponseLines = (text) => {
  return text.split('\n').filter(line => line.trim().length > 0)
}

// Simulated AI response (replace with actual API)
const simulateAIResponse = async (messageId, onUpdate) => {
  const thinkingSteps = [
    'Searching the web...',
    'Reading sources...',
    'Checking context...',
    'Building response...',
  ]

  // Simulate stage 1: thinking (immediate)
  onUpdate(messageId, { status: 'thinking' })

  // Simulate stage 2: sources (after 1.5s)
  await new Promise(resolve => setTimeout(resolve, 1500))
  onUpdate(messageId, { status: 'sources', currentStep: 0 })

  // Animate through steps
  for (let i = 0; i < thinkingSteps.length; i++) {
    await new Promise(resolve => setTimeout(resolve, 1000))
    onUpdate(messageId, { currentStep: i + 1 })
  }

  // Simulate stage 3: final response (after step animation)
  const finalText = `I've analyzed your request thoroughly. Here's what I found:

Key Findings: The information has been gathered from multiple sources and cross-referenced for accuracy.

Analysis: After reviewing the available context and data, here are the main points:
- Point 1: Relevant information from source analysis
- Point 2: Additional insights from web search
- Point 3: Context-based recommendations

Recommendations: Based on the analysis above, consider these actions:
- Action 1: Immediate next step to take
- Action 2: Medium-term strategy consideration
- Action 3: Long-term planning approach`

  const lines = getResponseLines(finalText)
  onUpdate(messageId, { status: 'response', lines })
}

const App = () => {
  const [message, setMessage] = useState('')
  const textareaRef = useRef(null)
  const [rows, setRows] = useState(MIN_ROWS)
  const [messages, setMessages] = useState([])
  const bottomRef = useRef(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.rows = MIN_ROWS
    const contentRows = Math.ceil(el.scrollHeight / LINE_HEIGHT)
    const clampedRows = Math.min(Math.max(contentRows, MIN_ROWS), MAX_ROWS)
    setRows(clampedRows)
    el.rows = clampedRows
  }, [message])

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  // Update a specific message in the messages array
  const updateMessage = (messageId, updates) => {
    setMessages(prev =>
      prev.map(msg =>
        msg.id === messageId ? { ...msg, ...updates } : msg
      )
    )
  }

  const handleSendMessage = async () => {
    if (!message.trim()) return

    // Create user message
    const userMessageId = generateId()
    const userMsg = {
      id: userMessageId,
      role: 'user',
      text: message,
      status: 'idle',
      lines: [],
    }

    // Create AI message that will go through stages
    const aiMessageId = generateId()
    const aiMsg = {
      id: aiMessageId,
      role: 'ai',
      text: '',
      status: 'thinking',
      currentStep: 0,
      lines: [],
      sources: [
        { title: 'Source 1: Documentation', url: 'https://example.com/docs' },
        { title: 'Source 2: Research Paper', url: 'https://example.com/research' },
        { title: 'Source 3: Web Article', url: 'https://example.com/article' },
      ],
      todoList: [
        { text: 'Query processing', completed: true },
        { text: 'Source retrieval', completed: true },
        { text: 'Context analysis', completed: true },
        { text: 'Response generation', completed: false },
      ],
      image: null,
    }

    // Append both messages to the list
    setMessages(prev => [...prev, userMsg, aiMsg])

    // Clear input
    setMessage('')
    setRows(MIN_ROWS)

    // Start AI response simulation
    simulateAIResponse(aiMessageId, updateMessage)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="flex flex-col h-screen bg-black overflow-hidden">
      {/* Top Navbar - Full Width */}
      <NavBar />

      {/* Main Layout - Sidebar and Content */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Secondary Navbar */}
          <SecondaryNavBar />

          {/* Chat Area - Messages */}
          <ChatArea
            messages={messages}
            thinkingSteps={[
              'Searching the web...',
              'Reading sources...',
              'Checking context...',
              'Building response...',
            ]}
            bottomRef={bottomRef}
          />

          {/* Status bar above input */}
          <ChatStatusBar style={{ width: '56px', flexShrink: 0 }} />

          {/* Message input area */}
          <div
            className="bg-[#040404ba] border-t border-gray-700 px-4 py-4 w-full overflow-hidden"
            style={{ flexShrink: 0, padding: '1rem', borderColor: '#1f1f1f' }}
          >
            <div className="flex gap-3 w-full">
              <textarea
                ref={textareaRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                rows={rows}
                className="chat-textarea flex-1 bg-black border border-gray-600 rounded-lg px-4 py-1 text-white  "
                style={{
                  padding: '0.75rem',
                  paddingTop: '1.3rem',
                  borderRadius: '0.375rem',
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #333',
                  wordWrap: 'break-word',
                  lineHeight: `${LINE_HEIGHT}px`,
                  overflowY: rows >= MAX_ROWS ? 'auto' : 'hidden',
                  overflowX: 'hidden',
                  transition: 'height 0.1s ease',
                  minWidth: 0,
                }}
              />
              <RippleButton
                className="bg-[#3a3737] hover:bg-[#302e2ee0] text-white rounded-lg font-medium transition-colors duration-200 border-[#8d8989] border-1 shrink-0 "
                rippleColor="rgba(255,255,255,0.7)"
                duration="600ms"
                onClick={handleSendMessage}
                style={{
                  width: '100px',
                  height: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                  flexShrink: 0,
                }}
              >
                <Send size={18} style={{ display: 'inline-block', flexShrink: 0, gap: '2px' }} />
                <span style={{ marginLeft: '15px' }}>Send</span>
              </RippleButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
