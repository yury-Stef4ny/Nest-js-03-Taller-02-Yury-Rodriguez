import { BaseEmployee } from "../modules/BaseEmployee";
import { Department } from "../interfaces/Employe";
import { Developer } from "../modules/Developer";
import { Manager } from "../modules/Manager";
import { ApiService } from "./ApiService";

export class EmployeeService {
    
    private employees: BaseEmployee[] = [];

    constructor(private apiService: ApiService) {
        console.log('EmployeeService initialized.');
    }

        async loadEmployeesFromApi(): Promise<void> {
            try {
                console.log('Cargando empleados desde la API...');
                const users = await this.apiService.getUsers();

                if (users.length === 0) {
                    throw new Error('No se encontraron usuarios en la API.');

                }
                const dev1 = new Developer(users[0], 1, ["TypeScript", "JavaScript"]);
                this.employees.push(dev1);

                const dev2 = new Developer(users[1], 2, ["Python", "Django"]);

                this.employees.push(dev2);

                const manager1 = new Manager(users[2], 3, Department.IT,5);
                this.employees.push(manager1);
                console.log(` Se crearon ${this.employees.length} empleados exitosamente`);
            } catch (error) {
                console.error('Error al cargar empleados desde la API:', error);
                throw error;
            }

    }

    getEmployeeById(id: number): BaseEmployee | undefined {
        const employee = this.employees.find(emp => emp.getId() === id);
        if (employee) {
            console.log(`Empleado encontrado: ${employee.getName()}`);  
        } else {
            console.log(`Empleado con ID ${id} no encontrado.`);
        }
        return employee;
    }
    getAllEmployees(): BaseEmployee[] {
        console.log(`Total empleados: ${this.employees.length}`);
        return this.employees;
    }
    addEmployee(employee: BaseEmployee): void {
        this.employees.push(employee);
        console.log(`Empleado agregado: ${employee.getName()}`);
    }
}