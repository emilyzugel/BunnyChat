import React, { useState } from "react"
import SideBar from "../components/SideBar"
import ChatContainer from "../components/ChatContainer"
import RightSideBar from "../components/RightSideBar"

const HomePage = () => {
  const [selectedUser, setSelectedUser] = useState(null)

  return (
    <div className="w-full h-screen p-4">
      <div className={`
        backdrop-blur-xl border-2 border-gray-600 rounded-2xl 
        overflow-hidden h-full grid
        ${selectedUser
          ? 'grid-cols-1 md:grid-cols-[300px_1fr_300px] lg:grid-cols-[350px_1fr_350px]'
          : 'grid-cols-1 md:grid-cols-[300px_1fr]'
        }`}
      >
        <SideBar
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
        />

        <ChatContainer selectedUser={selectedUser} />

        {selectedUser && (
          <RightSideBar
            selectedUser={selectedUser}
            setSelectedUser={setSelectedUser}
          />
        )}
      </div>
    </div>
  )
}

export default HomePage
