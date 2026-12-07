import React, { useContext } from 'react'
import { userAuthContext } from '../context/AuthContext';

const LogoutBtn = () => {
    const { logoutUser } = useContext(userAuthContext);
  return (
    <button onClick={logoutUser}
      className="px-3 py-1.5 bg-red-50 text-red-600 text-xs font-semibold rounded-full border border-red-200 hover:bg-red-100 cursor-pointer transition-colors shrink-0" >
      Log Out
    </button>
  )
}

export default LogoutBtn
