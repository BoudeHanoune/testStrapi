import { useEffect, useState } from "react";
import getUsers from "../application/queries/users/getUsers.query";
import { getToken, removeToken } from "../infrastructure/tokenStorage";
import type { User } from "../domain/User";
import deleteUser from "../application/commands/users/deleteUser.command";
import CreateUserModal from "../components/CreateUserModal";
import UpdateUserModal from "../components/EditUserModal";
import { useNavigate } from "react-router-dom";



function Dashboard(){
    const nav = useNavigate()
    const [selectedUser, setSelectedUser] = useState<User | null>(null)
    const [users, setUsers] = useState<User[]>([])
    const token = getToken()
    const [showModal, setShowModal] = useState(false)
    const [filter, setFilter] = useState("tous")
    const filteredUsers = filter === "tous"
        ? users
        : users.filter(user => user.role?.type === filter)

    function loadUsers(){
         if(token){
                getUsers(token).then(response => {
                    setUsers(response.data)
                })
            }
    }

    function handleDelete(id: number){
        if(token)
            deleteUser(token, id).then(response => {loadUsers()})
    }
    
    useEffect (() => {
        loadUsers()
    }, [])

    return(
        <div className="min-h-screen bg-gray-100">
            <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
                <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
                <button className="text-sm text-red-500 hover:text-red-700" onClick={() => {removeToken(); nav("/login")}}>Se déconnecter</button>
            </header>
            <div className="flex gap-2">
                <button className="px-4 py-2 rounded-lg text-sm bg-white border border-gray-300 hover:bg-gray-50" onClick={() => setFilter("tous")}>Tous</button>
                <button className="px-4 py-2 rounded-lg text-sm bg-white border border-gray-300 hover:bg-gray-50" onClick={() => setFilter("admin")}>Admin</button>
                <button className="px-4 py-2 rounded-lg text-sm bg-white border border-gray-300 hover:bg-gray-50" onClick={() => setFilter("super_admin")}>Super Admin</button>
                <button className="px-4 py-2 rounded-lg text-sm bg-white border border-gray-300 hover:bg-gray-50" onClick={() => setFilter("client")}>Client</button>
            </div>
            
            <table className="w-full bg-white rounded-2xl shadow overflow-hidden">
                <thead>
                    <tr>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase bg-gray-50">Username</th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase bg-gray-50">email</th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase bg-gray-50">role</th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase bg-gray-50">actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredUsers.map(user => (
                        <tr key={user.id}>
                            <td className="px-6 py-4 text-sm text-gray-700">{user.username}</td>
                            <td className="px-6 py-4 text-sm text-gray-700">{user.email}</td>
                            <td className="px-6 py-4 text-sm text-gray-700">{user.role?.name}</td>
                            <td className="px-6 py-4 text-sm text-gray-700">
                                <button className="text-red-500 hover:text-red-700 text-xs mr-2" onClick={() => handleDelete(user.id)}>Supprimer</button>
                                <button className="text-blue-500 hover:text-blue-700 text-xs" onClick={() => setSelectedUser(user)}>Modifier</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg self-end" onClick={() => setShowModal(true)}>Créer un utilisateur</button>
            {showModal && (
                <CreateUserModal
                    onClose={() => setShowModal(false)}
                    onSuccess={() => {
                        setShowModal(false)
                        loadUsers()
                    }}
                 />
            )}
            {selectedUser && (
                <UpdateUserModal 
                    user={selectedUser}
                    onClose={() => setSelectedUser(null)}
                    onSuccess={() => {
                        setSelectedUser(null)
                        loadUsers()
                    }}
                />
            )}
        </div>
    )
}

export default Dashboard