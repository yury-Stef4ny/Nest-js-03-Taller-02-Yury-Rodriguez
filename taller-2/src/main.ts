import { ApiService } from "./api/ApiService";
import { EmployeeService } from "./api/EmployeeService";
import type { Employee } from "./interfaces/Employe";



async function main(): Promise<void>  {
    try {
        console.log('Iniciando la aplicación...');
        //crear instancias de los servicios
        const apiService = new ApiService();
        const employeeService = new EmployeeService(apiService);

        //cargar empleados desde la API
        await employeeService.loadEmployeesFromApi();

        console.log('\n--- Todos los empleados ---');

            //listar todos los empleados
        const employees : Employee[] = employeeService.getAllEmployees();

        console.log("=== SISTEMA DE EMPLEADOS ===");
    employees.forEach((emp) => {
      console.log(`ID: ${emp.id}`);
      console.log(`Nombre: ${emp.name}`);
      console.log(`Edad: ${emp.age}`);
      console.log(`Email: ${emp.email}`);
      console.log(`Género: ${emp.gender}`);
      console.log(`Departamento: ${emp.department}`);
      console.log(`Salario: $${emp.calculateSalary()}`);
      console.log("----------------------------");
    });
  } catch (error) {
    console.error("Error:", error);
  }
}

main();   