import api from "../../../infrastructure/strapiClient";

function updateUser(token: string, id: number, username: string, email: string, role: number){
    return api.put(`/api/users/${id}`,{username, email, role}, {headers: {Authorization: `Bearer ${token}`}})
}

export default updateUser