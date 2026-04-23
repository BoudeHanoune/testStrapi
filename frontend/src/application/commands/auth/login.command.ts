import api from "../../../infrastructure/strapiClient";

function login(identifier: string, password: string){
    return api.post('/api/auth/local', {identifier, password})

}

export default login