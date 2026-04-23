import { useState } from "react"
import createUser from "../application/commands/users/createUser.command"
import { getToken } from "../infrastructure/tokenStorage"

interface CreateUserModalProps {
    onClose: () => void
    onSuccess: () => void
}

function CreateUserModal({onClose, onSuccess} : CreateUserModalProps){
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [role, setRole] = useState(0)
    const token = getToken()

    function handleSubmit(){
        console.log("handleSubmit appelé")
        console.log("token:", token)
        console.log("username:", username)
        console.log("email:", email)
        console.log("password:", password)
        console.log("role:", role)
        if(token){
            createUser(token, username, email, password, role)
                .then(response => onSuccess())    
        }
    }

    return(
        <form >
            <input type="text" onChange={ (e) => setUsername(e.target.value)} value={username} placeholder="Username"/>
            <input type="email" onChange={(e) => setEmail(e.target.value)} value={email} placeholder="email"/>
            <input type="password" onChange={(e) => setPassword(e.target.value)} value={password} placeholder="password"/>
            <select onChange={(e) => setRole(Number(e.target.value))}>
                <option value={0}>Sélectonner un role</option>
                <option value={3}>Super admin</option>
                <option value={4}>Admin</option>
                <option value={5}>Client</option>
            </select>
            <button onClick={onClose}>Annuler</button>
            <button onClick={(e) => {
                e.preventDefault()
                handleSubmit()
            }}>Creer</button>
        </form>
    )
    
}

export default CreateUserModal