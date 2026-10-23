export interface Employee {
  id: number;
  name: string;
  username?: string;
  email: string;
  phone?: string;
  website?: string;
  street?: string;
  suite?: string;
  city?: string;
  zipcode?: string;
  companyName?: string;
  department?: string;
  designation?: string;
  salary?: number;
  joiningDate?: string;
  status?: 'Active' | 'Inactive';
}
