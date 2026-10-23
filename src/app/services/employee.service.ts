import { Injectable } from '@angular/core';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private storageKey = 'employees';

  getAll(): Employee[] {
    return JSON.parse(
      localStorage.getItem(this.storageKey) || '[]',
    ) as Employee[];
  }

  getById(id: number): Employee | undefined {
    return this.getAll().find((employee) => employee.id === id);
  }

  add(employee: Omit<Employee, 'id'>): void {
    const employees = this.getAll();

    const newId = employees.length
      ? Math.max(...employees.map((employee) => employee.id)) + 1
      : 1;

    const newEmployee: Employee = {
      ...employee,
      id: newId,
    };

    employees.push(newEmployee);

    localStorage.setItem(this.storageKey, JSON.stringify(employees));
  }

  update(employee: Employee): void {
    const employees = this.getAll();

    const index = employees.findIndex((item) => item.id === employee.id);

    if (index === -1) {
      return;
    }
    employees[index] = employee;

    localStorage.setItem(this.storageKey, JSON.stringify(employees));
  }
  delete(id: number): void {
    const employees = this.getAll().filter((employee) => employee.id !== id);

    localStorage.setItem(this.storageKey, JSON.stringify(employees));
  }
}
