import React from 'react'
import {Lock, Mail, User2Icon } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../configs/api'
import { login } from '../app/features/authSlice'

const Login = () => {
    const dispatch = useDispatch() 
    const navigate = useNavigate()
    const query = new URLSearchParams(window.location.search)
    const urlState = query.get('state')
    const [state, setState] = React.useState(urlState || "login")

    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        password: ''
    })

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const { data } = await api.post(`/api/users/${state}`, formData)
            dispatch(login(data))
            localStorage.setItem('token', data.token)
            toast.success(data.message)
            navigate('/app')
        } catch (error) {
            toast(error?.response?.data?.message || error.message)
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    return (
        <div className='flex items-center justify-center min-h-screen bg-transparent'>
            <form onSubmit={handleSubmit} className="sm:w-[350px] w-full text-center border border-gray-300/60 rounded-2xl px-8 bg-white/90 backdrop-blur">
                <h1 className="text-gray-900 text-3xl mt-10 font-medium">{state === "login" ? "Login" : "Sign up"}</h1>
                <p className="text-gray-500 text-sm mt-2">Please {state} to continue</p>
                {state !== "login" && (
                    <div className="flex items-center mt-6 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
                        <User2Icon size={16} color='#6B7280'/>   
                        <input type="text" name="name" placeholder="Name" className="flex-1 w-full h-full bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-sm text-gray-900 pr-6" value={formData.name} onChange={handleChange} required />       
                    </div>
                )}
                <div className="flex items-center w-full mt-4 bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
                    <Mail size={13} color='#6B7280' />
                    <input type="email" name="email" placeholder="Email id" className="flex-1 w-full h-full bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-sm text-gray-900 pr-6" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
                    <Lock size={13} color='#6B7280' />
                    <input type="password" name="password" placeholder="Password" className="flex-1 w-full h-full bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-sm text-gray-900 pr-6" value={formData.password} onChange={handleChange} required />
                </div>
                <div className="mt-4 text-left text-indigo-700">
                    <button className="text-sm cursor-pointer" type="reset">Forget password?</button>
                </div>
                <button type="submit" className="mt-2 w-full h-11 rounded-full text-white bg-indigo-700 hover:opacity-90 transition-opacity cursor-pointer">
                    {state === "login" ? "Login" : "Sign up"}
                </button>
                <p onClick={() => setState(prev => prev === "login" ? "register" : "login")} className="text-gray-500 text-sm mt-3 mb-11 cursor-pointer">
                    {state === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
                    <span className="text-indigo-500 hover:underline">click here</span>
                </p>
            </form>
        </div>
    )
}

export default Login
