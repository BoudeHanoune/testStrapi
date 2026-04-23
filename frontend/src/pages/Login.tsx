import { useState } from "react"
import { useNavigate } from 'react-router-dom'
import login from "../application/commands/auth/login.command";
import { setToken } from "../infrastructure/tokenStorage";


function Login() {
    const nav = useNavigate()
    const [email, setEmail] = useState("");
    const [password, setPassWord] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault()
        login(email,password)
        .then(response => {
            const token = response.data.jwt
            console.log(token)
            setToken(token)
            nav('/dashboard')
        })
        .catch(error =>{
            console.log(error)
        })
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md flex flex-col gap-4" onSubmit={handleSubmit}>
                <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Connexion</h1>
                <input
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                />
                <input 
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassWord(e.target.value)}
                    placeholder="Mot de passe"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium w-full py-2 rounded-lg transition-colors" type="submit">Se connecter</button>
            </form>
        </div>
    ) 
}

export default Login