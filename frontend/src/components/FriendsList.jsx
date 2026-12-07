import React, { useContext } from 'react'
import { FaSearch } from "react-icons/fa";
import { SearchUserContext } from '../context/searchFriends';
import { SocketUserContext } from '../context/SocketContext';
import { userAuthContext } from '../context/AuthContext';
import LogoutBtn from './LogoutBtn';
import { RiChatVoiceAiLine } from 'react-icons/ri';

const FriendsList = () => {

  const { userName, setUserName, searchingUser, friends, searchFriends, startChating } = useContext(SearchUserContext)
  const { onlineUsers, unreadCounts } = useContext(SocketUserContext)
  const { user } = useContext(userAuthContext)

  const isOnline = (userId) => onlineUsers?.includes(userId)
  // const getInitials = (name) => (name || '?').trim().split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2)

  // Show search results while typing, otherwise the chat history
  const listToShow = userName.length > 0 ? (searchFriends || []) : (friends || [])

  const renderUser = (u) => (
    <div
      key={u._id}
      className='flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-100 active:bg-gray-200 cursor-pointer transition-colors'
      onClick={() => startChating(u._id)}
    >
      <div className='relative shrink-0'>
        <div className={`w-11 h-11 rounded-full flex items-center justify-center text-white font-semibold text-sm ${isOnline(u._id) ? 'bg-linear-to-br from-green-400 to-emerald-600' : 'bg-linear-to-br from-blue-400 to-indigo-600'}`}>
          {getInitials(u.fullName)}
        </div>
        {isOnline(u._id) && <span className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full ring-2 ring-white'></span>}
      </div>

      <div className='flex-1 min-w-0'>
        <p className='font-medium text-gray-800 truncate'>{u.fullName}</p>
        <p className={`text-xs ${unreadCounts[u._id] > 0 ? 'text-red-500' : 'text-gray-400'}`}>
          {unreadCounts[u._id] > 0 ? `${unreadCounts[u._id]} new message${unreadCounts[u._id] > 1 ? 's' : ''}` : (isOnline(u._id) ? 'Online' : 'Offline')}
        </p>
      </div>

      {unreadCounts[u._id] > 0 && (
        <span className='bg-red-500 text-white text-xs font-bold rounded-full min-w-5 h-5 px-1.5 flex items-center justify-center shrink-0'>
          {unreadCounts[u._id]}
        </span>
      )}
    </div>
  )

  return (
    <div className='w-full h-full flex flex-col bg-white min-h-0'>
      {/* Brand header */}
      <div className='px-4 pt-4 pb-2 flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <RiChatVoiceAiLine size={26} className='text-blue-500' />
          <h1 className="font-bold text-lg text-gray-800 font-serif">Let's Chats</h1>
        </div>
        <LogoutBtn />
      </div>

      {/* Logged-in user card */}
      <div className='flex items-center gap-3 px-4 py-2 mx-2 rounded-xl bg-gray-50'>
        <div className='w-9 h-9 rounded-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0'>
          {/* {getInitials(user?.fullName)} */}
        </div>
        <div className='min-w-0'>
          <p className='text-sm font-semibold text-gray-800 truncate'>{user?.fullName}</p>
          <p className='text-[11px] text-green-600 flex items-center gap-1.5'>
            <span className='w-1.5 h-1.5 bg-green-500 rounded-full inline-block'></span>
            Online
          </p>
        </div>
      </div>

      {/* Search bar */}
      <div className='px-4 py-3'>
        <div className='flex items-center gap-2 px-4 py-2 bg-gray-100 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-400 rounded-full transition-all'>
          <input
            type="text"
            className='h-full outline-none w-full bg-transparent text-sm'
            placeholder='Search users...'
            value={userName}
            onChange={(e) => {
              setUserName(e.target.value)
              searchingUser()
            }}
            onKeyDown={(e) => { if (e.key === 'Enter') searchingUser() }}
          />
          <FaSearch size={14} className='cursor-pointer text-gray-500 hover:text-blue-500 transition-colors shrink-0' onClick={() => searchingUser()} />
        </div>
      </div>

      {/* User list */}
      <div className='flex-1 min-h-0 overflow-y-auto px-2 pb-4'>
        {listToShow.length > 0 ? (
          listToShow.map(renderUser)
        ) : (
          <div className='text-center text-gray-400 text-sm py-10 px-4'>
            {userName.length > 0 ? 'No users found' : 'No chats yet — search for someone to start chatting'}
          </div>
        )}
      </div>
    </div>
  )
}

export default FriendsList
