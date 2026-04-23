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
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" >
            <form className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md flex flex-col gap-3">
                <h2 className="text-lg font-bold text-gray-800 mb-2 text-center">Modifier</h2>
                <input className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" onChange={ (e) => setUsername(e.target.value)} value={username} placeholder="Username"/>
                <input className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" type="email" onChange={(e) => setEmail(e.target.value)} value={email} placeholder="email"/>
                <select className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setRole(Number(e.target.value))}>
                    <option value={0}>Sélectonner un role</option>
                    <option value={3}>Super admin</option>
                    <option value={4}>Admin</option>
                    <option value={5}>Client</option>
                </select>
                <div className="flex gap-3 mt-2">
                    <button className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg text-sm hover:bg-gray-50" onClick={onClose}>Annuler</button>
                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm" onClick={(e) => {
                        e.preventDefault()
                        handleSubmit()
                    }}>Modifier</button>
                </div>
                
            </form>
        </div>
        
    )
    
}

export default UpdateUserModal