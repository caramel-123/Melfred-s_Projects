import { useState } from 'react'
import { Chatbot } from 'supersimpledev'
import './ChatInput.css';

export function ChatInput({chatMessages, setChatMessages}) {
  const [ inputText, setInputText ] = useState('');

  function saveInputText(event) {
    // event.target - The element that triggered the event; <input> 
    // event.target.value - The current text inside the input
    setInputText(event.target.value) ;
  }

  function sendMessage() {
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      }
    ];
    
    // Replace the current chatMessages array with newChatMessages.
    setChatMessages(newChatMessages);

    const response = Chatbot.getResponse(inputText);
    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);
    setInputText('')
  }

  return (
    <div className="chat-input-container">
      <input 
        placeholder="Send a message to Chatbot" 
        size="30"
        onChange={saveInputText} // It runs every time the input value changes
        value={inputText} // Set the input value to the variable inputText
        className="chat-input"
      />
      <button 
        onClick={sendMessage}
        className="send-button"
      >Send</button>
    </div>
  )
}