export interface User {
  id: number;
  username: string;
  fullName: string;
  email: string;
  role: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  password: string;
  fullName: string;
  email: string;
  role?: string;
}

export interface Child {
  id: number;
  name: string;
  age: number;
  gender: string;
  dateOfBirth: Date | string;
  height: number;
  weight: number;
  parentName: string;
  contactNumber: string;
  address: string;
  registrationDate: Date | string;
}

export interface Attendance {
  id: number;
  childId: number;
  date: Date | string;
  present: boolean;
  remarks?: string;
}

export interface AttendanceWithChildInfo extends Attendance {
  childName?: string;
}

export interface MedicalRecord {
  id: number;
  childId: number;
  date: Date | string;
  vaccinationName?: string;
  illness?: string;
  treatment?: string;
  doctorName?: string;
  nextVisitDate?: Date | string;
  remarks?: string;
}

export interface MedicalRecordWithChildInfo extends MedicalRecord {
  childName?: string;
}

export interface NutritionMenu {
  id: number;
  weekStartDate: Date | string;
  weekEndDate: Date | string;
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
  createdBy: number;
}

export interface FoodStock {
  id: number;
  itemName: string;
  quantity: number;
  unit: string;
  receivedDate: Date | string;
  expiryDate?: Date | string;
  supplierName: string;
  remarks?: string;
}

export interface Invoice {
  id: number;
  invoiceNumber: string;
  date: Date | string;
  supplierName: string;
  amount: number;
  paymentStatus: string;
  remarks?: string;
}

export interface Helper {
  id: number;
  name: string;
  role: string;
  contactNumber: string;
  address: string;
  joinDate: Date | string;
  workingHours: string;
  salaryPerMonth: number;
}
