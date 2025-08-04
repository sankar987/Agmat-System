import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  if (!date) return '';
  
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(amount);
}

export const genderOptions = [
  { label: 'Male', value: 'Male' },
  { label: 'Female', value: 'Female' },
  { label: 'Other', value: 'Other' }
];

export const roleOptions = [
  { label: 'Cook', value: 'cook' },
  { label: 'Assistant', value: 'assistant' },
  { label: 'Cleaner', value: 'cleaner' },
  { label: 'Teacher', value: 'teacher' },
  { label: 'Helper', value: 'helper' }
];

export const paymentStatusOptions = [
  { label: 'Paid', value: 'paid' },
  { label: 'Pending', value: 'pending' }
];

export const unitOptions = [
  { label: 'Kg', value: 'kg' },
  { label: 'g', value: 'g' },
  { label: 'L', value: 'l' },
  { label: 'ml', value: 'ml' },
  { label: 'Units', value: 'units' },
  { label: 'Packets', value: 'packets' }
];

export function calculateAge(dateOfBirth: Date | string): number {
  const dob = typeof dateOfBirth === 'string' ? new Date(dateOfBirth) : dateOfBirth;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  
  return age;
}
