import api from "../../../infrastructure/strapiClient";

function deleteUser(token: string, id: number){
    return api.delete(`/api/users/${id}`, {headers : {Authorization: `Bearer ${token}`}})
}
export default deleteUser