export type User = {
    id: string;
    name: string
    email: string;
    role: string;
    refreshToken?: string;
}

export type LogUser = {
    name?:string;
    email: string;
    password: string;
}