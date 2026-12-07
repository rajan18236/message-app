import React, { useContext, useEffect, useRef } from 'react'
import { IoArrowBackOutline } from "react-icons/io5";
import { IoMdSend } from "react-icons/io";
import { SearchUserContext } from '../context/searchFriends';
import { SocketUserContext } from '../context/SocketContext';

const ChatBox = () => {
  const { userMessages, setUserMessages, sendingMessage, setSendingMessage, funSendMessage, anotherUser, setAnotherUser } = useContext(SearchUserContext);
  const { socket, setActiveChat, onlineUsers } = useContext(SocketUserContext);
  const scrollRef = useRef(null);

  const isOnline = onlineUsers?.includes(anotherUser._id);

  const getInitials = (name) =>
    (name || '?').trim().split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [userMessages])

  useEffect(() => {
    if (!socket) return;

    socket.on("newMessage", (newMessage) => {
      setUserMessages(prev => [...prev, newMessage])
    })
    return () => socket.off("newMessage")
  }, [socket, setUserMessages])

  const handleSend = () => {
    if (!sendingMessage.trim()) return;
    funSendMessage(anotherUser._id);
  }

  // A message is "sent by me" when its sender is NOT the other user
  const isSentByMe = (message) => message.senderId.toString() !== anotherUser._id.toString();

  return (
    <div className='w-full flex flex-col h-full min-h-0 bg-white'>
      {/* Header with avatar, name and online status */}
      <header className='flex items-center gap-3 px-3 md:px-4 py-2.5 bg-white border-b border-gray-200 shadow-sm z-10'>
        <IoArrowBackOutline size={22} onClick={() => {
          setUserMessages([])
          setAnotherUser({})
          setActiveChat(null)
        }} className='cursor-pointer text-gray-600 hover:text-blue-500 transition-colors shrink-0' />

        <div className='relative shrink-0'>
          <div className='w-10 h-10 rounded-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm'>
            {getInitials(anotherUser.fullName)}
          </div>
          {isOnline && <span className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full ring-2 ring-white'></span>}
        </div>

        <div className='min-w-0'>
          <p className='font-semibold text-gray-800 truncate'>{anotherUser.fullName}</p>
          <p className={`text-xs ${isOnline ? 'text-green-600' : 'text-gray-400'}`}>
            {isOnline ? 'Online' : 'Offline'}
          </p>
        </div>
      </header>

      {/* Messages */}
      <section ref={scrollRef} className='flex-1 min-h-0 overflow-y-auto p-3 md:p-4 bg-[#eaeef5]'>
        {userMessages && userMessages.length > 0 ?
          userMessages.map((message, index) => {
            const sent = isSentByMe(message)
            const messageDate = new Date(message.updatedAt)
            const prevMessage = userMessages[index - 1]
            // Only show a date chip when the day changes between messages
            const showDate = !prevMessage || new Date(prevMessage.updatedAt).toDateString() !== messageDate.toDateString()

            return (
              <div key={message._id}>
                {showDate && (
                  <div className='flex justify-center my-3'>
                    <span className='text-[11px] font-medium text-gray-600 bg-white px-3 py-1 rounded-full shadow-sm'>
                      {messageDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                )}

                <div className={`flex ${sent ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] sm:max-w-[65%] md:max-w-[55%] px-4 py-2 rounded-2xl shadow-sm ${sent ? 'bg-blue-500 text-white rounded-br-md' : 'bg-white text-gray-800 rounded-bl-md'}`}>
                    <p className='text-sm md:text-[15px] leading-snug wrap-break-word whitespace-pre-wrap'>{message.textMessage}</p>
                    <span className={`text-[10px] mt-1 block text-right ${sent ? 'text-blue-100' : 'text-gray-400'}`}>
                      {messageDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>
            )
          })
          : (
            <div className='h-full flex items-center justify-center'>
              <p className='text-gray-400 text-sm'>No messages yet — say hello and start the conversation</p>
            </div>
          )}
      </section>

      {/* Message input */}
      <section className='p-2.5 md:p-3 bg-white border-t border-gray-200'>
        <div className='flex items-center gap-2 bg-gray-100 rounded-full pl-4 pr-1.5 py-1.5'>
          <input
            type="text"
            className='flex-1 bg-transparent outline-none text-sm md:text-base py-1'
            placeholder='Type a message...'
            value={sendingMessage}
            onChange={(e) => setSendingMessage(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSend() }}
          />
          <button
            onClick={handleSend}
            disabled={!sendingMessage.trim()}
            className='w-9 h-9 md:w-10 md:h-10 rounded-full bg-blue-500 text-white flex items-center justify-center transition-all hover:bg-blue-600 disabled:opacity-40 disabled:cursor-not-allowed shrink-0'
          >
            <IoMdSend size={18} />
          </button>
        </div>
      </section>
    </div>
  )
}

export default ChatBox
