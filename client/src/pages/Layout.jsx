import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import {useSelector} from 'react-redux'
import Loader from "../components/builder/Loader";
import Login from './Login'

const Layout = () => {

  const {user, loading} = useSelector(state => state.auth)

  if(loading){
    return <Loader />
  }

  return (
    <div>
      {
        user ? (
        <div className='min-h-screen bg-transparent'>
          <Navbar />
          <Outlet />
        </div>
      ) 
      : <Login />
      }
      
    </div>
  )
}

export default Layout
