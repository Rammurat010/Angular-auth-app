import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.css',
})
export class EmployeesComponent implements OnInit {
  employees: Employee[] = [];
  searchText = '';

  constructor(
    private service: EmployeeService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employees = this.service.getAll();
  }

  get filteredEmployees(): Employee[] {
    const search = this.searchText.trim().toLowerCase();

    return this.employees.filter((employee) =>
      [
        employee.id,
        employee.name,
        employee.username,
        employee.email,
        employee.phone,
        employee.department,
        employee.designation,
        employee.companyName,
      ].some((value) =>
        String(value ?? '')
          .toLowerCase()
          .includes(search),
      ),
    );
  }

  edit(id: number): void {
    this.router.navigate(['/employees/edit', id]);
  }

  delete(id: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.service.delete(id);
      this.loadEmployees();
    }
  }
}
