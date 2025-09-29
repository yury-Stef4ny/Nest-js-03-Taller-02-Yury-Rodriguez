import { BaseEmployee } from "./BaseEmployee";
import type { User } from "../interfaces/Employe";
import { Department } from "../interfaces/Employe";


export class Developer extends BaseEmployee {
    public programmingLanguages: string[];

    constructor(user: User, id: number, Languages: string[]) {
        super(user, id, Department.IT);
        this.programmingLanguages = Languages;
    }

    getDetails(): string {
        return `Developer [ID: ${this.id}, 
        Name: ${this.name}, 
        Age: ${this.age},
        Email: ${this.email},
        Gender: ${this.gender},
        Department: ${this.department},
        Languages: ${this.programmingLanguages.join(", ")}
        salary: ${this.calculateSalary()}
        ]`.trim();


    }

    calculateSalary(): number {
        const baseSalary = 4000;
        const bonusPerLanguage = this.programmingLanguages.length * 300;
        return baseSalary + bonusPerLanguage;

    }

}
