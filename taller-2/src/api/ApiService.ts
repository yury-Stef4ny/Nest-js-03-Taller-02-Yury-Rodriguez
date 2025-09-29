import type { User } from "../interfaces/Employe";
import type { ApiResponse } from "../interfaces/Employe";
import type { ApiUser } from "../interfaces/Employe";

export class ApiService {
    private apiUrl= "https://dummyjson.com/users";
    async getUsers(): Promise<User[]> {
        try {
            console.log('Obteniendo usuarios de la API...');
            const response = await fetch(this.apiUrl);
            if (!response.ok) {
                throw new Error(`Error en la solicitud: ${response.statusText}`);
            }
            const data: ApiResponse = await response.json();
// mapear la respuesta de la API al formato User
            const users: User[] = data.users.map((apiUser: ApiUser) => ({
                name: `${apiUser.firstName} ${apiUser.lastName}`,
                age: apiUser.age,
                email: apiUser.email,
                gender: apiUser.gender
            }));
            console.log('Usuarios obtenidos:', users);
            return users;
        } catch (error) {
            console.error('Error al obtener usuarios:', error);
            throw new Error(`No se pudieron obtener los usuarios: ${error}`);
        }
    }
    async getUserById(id: number): Promise<User | null> {
        try {
            console.log(`Obteniendo usuario con ID ${id} de la API...`);
            const response = await fetch(`${this.apiUrl}/${id}`);
            if (!response.ok) {
                if (response.status === 404) {
                    console.warn(`Usuario con ID ${id} no encontrado.`);
                    return null;
                }
                throw new Error(`Error en la solicitud: ${response.status}`);
            }
            const apiUser: ApiUser = await response.json();
            const user: User = {
                name: `${apiUser.firstName} ${apiUser.lastName}`,
                age: apiUser.age,
                email: apiUser.email,
                gender : apiUser.gender
            };
            console.log('Usuario obtenido:', user);
            return user;
        } catch (error) {
            console.error(`Error al obtener usuario con ID ${id}:`, error);
            throw new Error(`No se pudo obtener el usuario con ID ${id}: ${error}`);
        }
}
}

