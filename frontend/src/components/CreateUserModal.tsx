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
        if(token){
            createUser(token, username, email, password, role)
                .then(response => onSuccess())    
        }
    }

    return(
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <form className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md flex flex-col gap-3">
                <h2 className="text-lg font-bold text-gray-800 mb-2 text-center">Créer</h2>
                <input className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" onChange={ (e) => setUsername(e.target.value)} value={username} placeholder="Username"/>
                <input className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" type="email" onChange={(e) => setEmail(e.target.value)} value={email} placeholder="email"/>
                <input className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" type="password" onChange={(e) => setPassword(e.target.value)} value={password} placeholder="password"/>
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
                    }}>Creer</button>
                </div>
                
            </form>
        </div>

    )
    
}

export default CreateUserModal