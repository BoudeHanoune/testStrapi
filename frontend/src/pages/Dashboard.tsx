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
        <div>
            <h1>Dashboard</h1>
            <button onClick={() => {removeToken(); nav("/login")}}>Se déconnecter</button>
            <button onClick={() => setFilter("tous")}>Tous</button>
            <button onClick={() => setFilter("admin")}>Admin</button>
            <button onClick={() => setFilter("super_admin")}>Super Admin</button>
            <button onClick={() => setFilter("client")}>Client</button>
            <table>
                <thead>
                    <tr>
                        <th>Username</th>
                        <th>email</th>
                        <th>role</th>
                        <th>actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredUsers.map(user => (
                        <tr key={user.id}>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                            <td>{user.role?.name}</td>
                            <td>
                                <button onClick={() => handleDelete(user.id)}>Supprimer</button>
                                <button onClick={() => setSelectedUser(user)}>Modifier</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <button onClick={() => setShowModal(true)}>Créer un utilisateur</button>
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