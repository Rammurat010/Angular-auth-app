import { Component, OnInit } from '@angular/core';
import {
  ReactiveFormsModule,
  NonNullableFormBuilder,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css',
})
export class EmployeeFormComponent implements OnInit {
  employeeId: number | null = null;

  employeeForm;

  constructor(
    private fb: NonNullableFormBuilder,
    private service: EmployeeService,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    this.employeeForm = this.fb.group({
      name: ['', Validators.required],
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      website: [''],

      street: ['', Validators.required],
      suite: [''],
      city: ['', Validators.required],
      zipcode: ['', Validators.required],

      companyName: ['', Validators.required],
      department: ['', Validators.required],
      designation: ['', Validators.required],

      salary: [30000, [Validators.required, Validators.min(0)]],
      joiningDate: ['', Validators.required],
      status: ['Active' as 'Active' | 'Inactive', Validators.required],
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id !== null) {
      this.employeeId = Number(id);

      const employee = this.service.getById(this.employeeId);

      if (employee) {
        this.employeeForm.patchValue(employee);
      } else {
        this.router.navigate(['/employees']);
      }
    }
  }

  save(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const formValue = this.employeeForm.getRawValue();

    if (this.employeeId !== null) {
      const employee: Employee = {
        ...formValue,
        id: this.employeeId,
        salary: Number(formValue.salary),
      };

      this.service.update(employee);
    } else {
      this.service.add({
        ...formValue,
        salary: Number(formValue.salary),
      });
    }

    this.router.navigate(['/employees']);
  }

  cancel(): void {
    this.router.navigate(['/employees']);
  }
}
