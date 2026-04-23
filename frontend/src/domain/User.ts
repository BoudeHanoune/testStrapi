export interface User {
    id: number
    documentId: string
    username: string
    email: string
    confirmed: boolean
    blocked: boolean
    role: Role
}

export interface Role {
    id: number
    name: string
    type: string
}