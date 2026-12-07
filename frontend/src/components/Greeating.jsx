import React, { useContext } from 'react'
import { userAuthContext } from '../context/AuthContext'
import { RiChatVoiceAiLine } from "react-icons/ri";


const Greeating = () => {
    const { user } = useContext(userAuthContext)
    return (
        <div className='w-full h-full flex flex-col justify-center items-center gap-3 p-6 text-center'>
            <div className='w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center'>
                <RiChatVoiceAiLine size={44} className='text-blue-500 animate-bounce' />
            </div>
            <h1 className='text-2xl font-bold text-gray-800'>
                Hello, {user?.fullName}!
            </h1>
            <p className='text-sm text-gray-500 max-w-xs'>
                Select a chat from the list to start messaging, or search for someone new.
            </p>
        </div>
    )
}

export default Greeating
