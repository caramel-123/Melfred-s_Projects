import { useRef, useEffect } from 'react'
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css'


export function ChatMessages({chatMessages}) {
  const chatMessagesRef = useRef(null)

  useEffect(() => {
    // .current is the value stored inside the ref box. You can put anything there:
    const containerElem = chatMessagesRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight
    }
    console.log('updated')
  }, [chatMessages])
  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage 
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.id}
          />
        )
      })}
    </div>
  )
}
export default ChatMessages;