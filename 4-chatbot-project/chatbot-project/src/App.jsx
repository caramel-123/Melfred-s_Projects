import { useState } from 'react'
import { ChatInput } from './components/ChatInput'
import ChatMessages from './components/ChatMessages'
import './App.css'


// Formats and displays the data messages

// Loops each object inside array

function App() {
  const [ chatMessages, setChatMessages ] = useState([{
    message: 'hello chatbot',
    sender: 'user',
    id: 'id1'
  }, {
    message: 'Hello! How can I help you?',
    sender: 'robot',
    id: 'id2'
  }, {
    message: 'can you get me todays date',
    sender: 'user',
    id: 'id3'
  }, {
    message: 'Today is January 26',
    sender: 'robot',
    id: 'id4'
  }])
  // const { chatMessages, setChatMessages } = array;
  // const chatMessages = array[0];
  // const setChatMessages = array[1];
return(
  <div className="app-container">
    <ChatMessages 
      chatMessages={chatMessages}
    />
    <ChatInput 
      chatMessages={chatMessages}
      setChatMessages={setChatMessages}
    />
    
  </div>
);
};

export default App
