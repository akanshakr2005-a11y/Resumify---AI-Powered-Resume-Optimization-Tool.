import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Layout from './pages/Layout'
import Dashboard from './pages/Dashboard'
import ResumeBuilder from './pages/ResumeBuilder'
import UploadExisting from './pages/UploadExisting'
import AnalyzePage from './pages/AnalyzePage'
import AnalyzeDetails from './pages/AnalyzeDetails'
import Preview from './pages/Preview'
import Login from './pages/Login'
import { useDispatch } from 'react-redux'
import { login, setLoading } from './app/features/authSlice'
import { useEffect } from 'react'
import {Toaster} from 'react-hot-toast'
import api from './configs/api'


const App = () => {

const dispatch = useDispatch()

const getUserData = async () =>{
  const token = localStorage.getItem('token')
  try{
    if(token){
      const {data} = await api.get('/api/users/data', {headers: {Authorization: token}})
      if(data.user){
        dispatch(login({token, user: data.user}))
      }
      dispatch(setLoading(false))
    }else{
      dispatch(setLoading(false))
    }
  }catch (error){
   dispatch(setLoading(false))
   console.log(error.message)
  }
}
useEffect(()=>{getUserData()
// eslint-disable-next-line react-hooks/exhaustive-deps
},[])


  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 -z-10 bg-[url('/bg-auth.svg')] bg-cover bg-center bg-no-repeat" />
       
       <Toaster />

      <Routes>
        <Route path='/' element={<Home />} />

        <Route path='app' element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path='builder/:resumeId' element={<ResumeBuilder />} />
          <Route path='upload/existing' element={<UploadExisting />} />
          <Route path='analyze/result' element={<AnalyzePage />} />
          <Route path='analyze/:id' element={<AnalyzeDetails />} />
        </Route>

        <Route path='view/:resumeId' element={<Preview />} />
       
      </Routes>
    </div>
  )
}

export default App
