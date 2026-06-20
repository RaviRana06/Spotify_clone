import React, { useState } from 'react'
import Navbar from '../Navbar'
import Home from './Home'

const HomePage = () => {
  const [user, setUser] = useState(null);

  return (
    <>
    <Navbar user={user} setUser={setUser}/>
    <Home/>
    </>
  )
}

export default HomePage
