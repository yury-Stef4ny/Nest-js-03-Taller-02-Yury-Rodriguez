import { BaseEmployee } from "./BaseEmployee";
import type { User } from "../interfaces/Employe";
import { Department } from "../interfaces/Employe";

export class Manager extends BaseEmployee {
  private teamSize: number;

  constructor(user: User, id: number, departament: Department, teamSize: number) {
    super(user, id, departament);
    this.teamSize = teamSize;
  }

  getDetails(): string {
    return `Manager [ID: ${this.id}, 
    Name: ${this.name}, 
    Age: ${this.age}, 
    Email: ${this.email}, 
    Gender: ${this.gender}, 
    Department: ${this.department}, 
    Team Size: ${this.teamSize}, 
    Salary: ${this.calculateSalary()}]`.trim();
  }

  calculateSalary(): number {
    const baseSalary = 4000;
    const bonusPerMember = this.teamSize * 300;
    return baseSalary + bonusPerMember;
  }
}