import api from "../../../infrastructure/strapiClient";

function createUser (token: string, username: string, email: string, password: string, role: number){
    return api.post('/api/users', {username, email, password, role}, {headers: {Authorization: `Bearer ${token}`}})
}

export default createUser