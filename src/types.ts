import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface QuotationItem {
  id: string;
  category: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

export interface QuotationData {
  quotationNumber: string;
  date: string;
  clientName: string;
  clientAddress: string;
  projectName: string;
  projectAddress: string;
  items: QuotationItem[];
  notes: string;
  companyName: string;
  companyAddress: string;
  companyPhone: string;
  companyEmail: string;
}
