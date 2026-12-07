import axios from 'axios';
import React, { createContext, useContext, useEffect, useState } from 'react'
import toast, { Toaster } from 'react-hot-toast';
import { SocketUserContext } from './SocketContext';


export const SearchUserContext = createContext()


const SearchFriendsContext = ({ children }) => {
    const [friends, setFriends] = useState([]);
    const [searchFriends, setSearchFriends] = useState([]);
    const [userName, setUserName] = useState("");
    const [userMessages, setUserMessages] = useState([]);
    const [anotherUser, setAnotherUser] = useState({});
    const [sendingMessage, setSendingMessage] = useState("");

    // Access socket context so we can mark a conversation as "active"
    // (which also clears its unread badge)
    const { setActiveChat } = useContext(SocketUserContext);

    const chatedWith = async () => { //Getting other user whom the person have chated with 
        try {
            const res = await axios.get(`https://chat-app-0my2.onrender.com/api/search/chatedWith`, { withCredentials: true })
            const result = res.data;
            setFriends(Array.isArray(result) ? result : [])
        } catch (error) {
            console.log(error.message);
        }
    }

    const searchingUser = async () => { // Search Other friends 
        const query = userName.trim()
        if (!query) return // empty input would hit the catch-all route and return HTML
        try {
            const res = await axios.get(`https://chat-app-0my2.onrender.com/api/search/name/${encodeURIComponent(query)}`, { withCredentials: true })
            const result = res.data;
            setSearchFriends(Array.isArray(result) ? result : [])
        } catch (error) {
            console.log(error.message);
            setSearchFriends([])
        }
    }
    const startChating = async (receiverId) => { // Fetching conversation between LoggedIn person and receiverId (another person id)
        try {
            const res = await axios.get(`https://chat-app-0my2.onrender.com/api/search/startingChating/${receiverId}`, { withCredentials: true })
            const result = res.data;
            setUserMessages(Array.isArray(result.messages) ? result.messages : [])
            setAnotherUser(result.AnotherUser)
            // Mark this conversation as active so incoming notifications
            // don't increment the unread badge while it's open
            setActiveChat(result.AnotherUser._id)
        } catch (error) {
            console.log(error.message);
        }
    }

    const funSendMessage = async (receiverId) => {
        try {
            const res = await axios.post(`https://chat-app-0my2.onrender.com/api/message/send/${receiverId}`, {
                message: sendingMessage
            }, { withCredentials: true })
            // if (res.data.success) return toast.success("successfull to send messages")
                setSendingMessage("")
        } catch (error) {
            console.log(error.message);

        }
    }

    return (
        <div><SearchUserContext.Provider value={{
            userName,
            setUserName,
            searchingUser,
            friends,
            searchFriends,
            startChating,
            userMessages,
            setUserMessages,
            chatedWith,
            sendingMessage,
            setSendingMessage,
            funSendMessage,
            anotherUser,
            setAnotherUser,
        }}>{children}</SearchUserContext.Provider></div>
    )
}

export default SearchFriendsContext