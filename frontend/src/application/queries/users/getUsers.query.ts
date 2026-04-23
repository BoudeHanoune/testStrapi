import api from "../../../infrastructure/strapiClient";

function getUsers(token: string){
    return (
        api.get('/api/users?populate=role', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
    )
}

export default getUsers