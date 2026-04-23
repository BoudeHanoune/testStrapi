import { useState } from "react"
import { getToken } from "../infrastructure/tokenStorage"
import type { User } from "../domain/User"
import updateUser from "../application/commands/users/updateUser.command"

interface UpdateUserModalProps {
    onClose: () => void
    onSuccess: () => void
    user: User
}

function UpdateUserModal({onClose, onSuccess, user} : UpdateUserModalProps){
    const [username, setUsername] = useState(user.username)
    const [email, setEmail] = useState(user.email)
    const [role, setRole] = useState(user.role.id)
    const token = getToken()

    function handleSubmit(){
        console.log("handleSubmit appelé")
        console.log("token:", token)
        console.log("username:", username)
        console.log("email:", email)
        console.log("role:", role)
        if(token){
            updateUser(token, user.id, username, email, role)
                .then(response => onSuccess())    
        }
    }

    return(
        <form >
            <input type="text" onChange={ (e) => setUsername(e.target.value)} value={username} placeholder="Username"/>
            <input type="email" onChange={(e) => setEmail(e.target.value)} value={email} placeholder="email"/>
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
            }}>Modifier</button>
        </form>
    )
    
}

export default UpdateUserModal