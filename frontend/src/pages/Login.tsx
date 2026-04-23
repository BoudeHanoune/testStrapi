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
        <div className="login-container">
            <h1>Connexion</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                />
                <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassWord(e.target.value)}
                    placeholder="Mot de passe"
                />
                <button type="submit">Se connecter</button>
            </form>
        </div>
    ) 
}

export default Login