import React, { useState, useEffect, useCallback } from 'react'
import { PlusIcon, UploadCloudIcon, XIcon, ScanTextIcon, FileTextIcon } from 'lucide-react'
import { useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from 'react-redux'
import api from '../configs/api'
import toast from 'react-hot-toast'
import { logout } from '../app/features/authSlice'

const Dashboard = () => {
  const { user, token } = useSelector(state => state.auth)
  const dispatch = useDispatch()

  const [allResumes, setAllResumes] = useState([])
  const [showCreateResumes, setShowCreateResumes] = useState(false)
  const [title, setTitle] = useState('')

  const navigate = useNavigate()

  const loadAllResumes = useCallback(async () => {
    try {
      const { data } = await api.get(`/api/users/resumes`, {
        headers: { Authorization: token }
      })
      setAllResumes(data.resumes || [])
    } catch (error) {
      if (error?.response?.status === 401) {
        dispatch(logout())
      } else {
        toast.error(error?.response?.data?.message || error.message)
      }
    }
  }, [token, dispatch])

  const createResume = async (e) => {
    e.preventDefault()
    try {
      const { data } = await api.post(`/api/resumes/create`, { title }, { headers: { Authorization: token } })
      setAllResumes([...allResumes, data.resume])
      setTitle('')
      setShowCreateResumes(false)
      toast.success("Resume created successfully!")
      navigate(`/app/builder/${data.resume._id}`)
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  useEffect(() => {
    if (token) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadAllResumes()
    }
  }, [token, loadAllResumes])

  return (
    <div className="min-h-screen bg-transparent">
      <div className='max-w-7xl mx-auto px-6 py-10'>

        <p className='text-3xl font-semibold mb-10 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent'>
          Welcome, {user?.name || 'User'}
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-3 gap-6'>

          <button onClick={() => setShowCreateResumes(true)} className='w-full h-48 flex flex-col items-center justify-center rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer'>
            <PlusIcon className='size-12 p-3 bg-gradient-to-br from-indigo-400 to-indigo-600 text-white rounded-full mb-3 transition-transform duration-300 group-hover:scale-110'/>
            <p className='text-sm font-medium text-slate-600 group-hover:text-indigo-600 transition-all duration-300'>
              Create Resume
            </p>
          </button>

          <button onClick={() => navigate('/app/upload/existing')} 
          className='w-full h-48 flex flex-col items-center justify-center rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer'>
            <UploadCloudIcon className='size-12 p-3 bg-gradient-to-br from-purple-400 to-purple-600 text-white rounded-full mb-3 transition-transform duration-300 group-hover:scale-110'/>
            <p className='text-sm font-medium text-slate-600 group-hover:text-purple-600 transition-all duration-300'>
              Upload Existing
            </p>
          </button>

          <button 
              onClick={() => navigate('/app/analyze/result')}
              className='w-full h-48 flex flex-col items-center justify-center rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer'
          >
              <ScanTextIcon className='size-12 p-3 bg-gradient-to-br from-green-400 to-emerald-600 text-white rounded-full mb-3 transition-transform duration-300 group-hover:scale-110'/>
              <p className='text-sm font-medium text-slate-600 group-hover:text-emerald-600 transition-all duration-300'>
                Analyze Resume
              </p>
          </button>

        </div>

        {/* User's Resumes List */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <FileTextIcon className="size-6 text-indigo-600" />
            Your Resumes
          </h2>

          {allResumes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {allResumes.map((resume) => (
                <div 
                  key={resume._id} 
                  onClick={() => navigate(`/app/builder/${resume._id}`)} 
                  className="group relative cursor-pointer bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between min-h-[140px]"
                >
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg group-hover:text-indigo-600 transition-colors duration-200">
                      {resume.title || 'Untitled Resume'}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Template: <span className="capitalize">{resume.template || 'classic'}</span>
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                    <span className="text-xs text-slate-400">
                      Created: {new Date(resume.createdAt).toLocaleDateString()}
                    </span>
                    <span className="text-xs font-semibold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      Edit Resume &rarr;
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 border-dashed flex flex-col items-center justify-center p-6 shadow-sm">
              <div className="size-16 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 mb-4">
                <FileTextIcon className="size-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">No resumes found</h3>
              <p className="text-slate-500 text-sm mt-1 max-w-sm">
                Get started by creating your first AI-optimized resume or uploading an existing one.
              </p>
              <button 
                onClick={() => setShowCreateResumes(true)} 
                className="mt-6 px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 shadow-sm transition cursor-pointer"
              >
                Create your first resume
              </button>
            </div>
          )}
        </div>

        {showCreateResumes && (
          <div className='fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in'>
            <form 
              onSubmit={createResume} 
              className='relative bg-white border border-slate-200 shadow-2xl rounded-2xl w-full max-w-md p-8 transform transition-all'
            >
              <h2 className='text-2xl font-bold text-slate-900 mb-2'>
                Create a New Resume
              </h2>
              <p className="text-slate-500 text-sm mb-6">
                Enter a title or name for your resume to get started. You can change this later.
              </p>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Resume Title</label>
                <input 
                  type="text" 
                  placeholder='e.g., Software Engineer - Google' 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className='w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-slate-900 text-sm transition-all' 
                  required 
                />
              </div>
           
              <div className="flex gap-3 justify-end">
                <button 
                  type="button"
                  onClick={() => {
                    setShowCreateResumes(false);
                    setTitle('');
                  }}
                  className="px-5 py-2.5 border border-slate-300 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className='px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 shadow-md transition cursor-pointer'
                >
                  Create
                </button>
              </div>

              <button 
                type="button"
                className='absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer p-1 rounded-full hover:bg-slate-100 transition-all' 
                onClick={() => {
                  setShowCreateResumes(false);
                  setTitle('');
                }}
              >
                <XIcon className="size-5" />
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  )
}

export default Dashboard
