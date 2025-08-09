import React from 'react'
import { getUSer } from './Api/userApi'
import { useEffect,useState } from 'react'
import User from './User'
import "./App.css"

function App() {
  const [userData, setuserdata]=useState(null)

  useEffect(()=>{
    getUSer().then((user)=>setuserdata(user.results[0]))
  },[])

  function handleRefresh(){
    getUSer().then((user)=>setuserdata(user.results[0]))
  }

  return (
    <div className='App'>
      {userData ? <User data={userData} onRefresh={handleRefresh} /> : <p>Loading...</p>}
    </div>
  )
}

export default App