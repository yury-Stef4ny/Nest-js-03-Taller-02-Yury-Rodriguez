import type { User, Department } from "../interfaces/Employe";

export abstract class BaseEmployee {
    public id: number;
    public name: string;
    public age: number;
    public email: string;
    public gender: string;
    public department: Department;

    constructor(user: User, id: number, department: Department) {
        this.id = id;
        this.name = user.name;
        this.age = user.age;
        this.email = user.email;
        this.gender = user.gender;
        this.department = department;


    }
    // Metodos

    abstract getDetails(): string;
    abstract calculateSalary(): number;


}
