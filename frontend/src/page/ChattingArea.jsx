import React, { useContext, useEffect } from 'react'
import FriendsList from '../components/FriendsList'
import ChatBox from '../components/ChatBox'
import Greeating from '../components/Greeating'
import { SearchUserContext } from '../context/searchFriends'

const ChattingArea = () => {
  const { anotherUser, chatedWith } = useContext(SearchUserContext);

  // A conversation is open when anotherUser has an id
  const chatOpen = !!(anotherUser && anotherUser._id);

  useEffect(() => {
    chatedWith();
  }, []);

  return (
    <div className='flex h-[100dvh] overflow-hidden bg-[#eef2f6]'>
      {/* Sidebar — full width on mobile when no chat is open,
          fixed column on desktop */}
      <aside className={`${chatOpen ? 'hidden md:flex' : 'flex'} w-full md:w-[330px] md:shrink-0 h-full min-h-0 flex-col md:border-r md:border-gray-200`}>
        <FriendsList />
      </aside>

      {/* Main area — chat when a conversation is open, greeting otherwise.
          On mobile only one panel shows at a time */}
      <main className={`${chatOpen ? 'flex' : 'hidden md:flex'} flex-1 min-w-0 h-full`}>
        {chatOpen ? <ChatBox /> : <Greeeting />}
      </main>
    </div>
  )
}

export default ChattingArea
