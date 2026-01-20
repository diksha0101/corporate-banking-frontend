export type CreditStatus =
  | 'Pending'
  | 'Approved'
  | 'Rejected';

export interface CreditRequest {
  id?: string;
  clientId: string;
  requestAmount: number;
  tenureMonths: number;
  purpose: string;
  status?: 'Pending' | 'Approved' | 'Rejected';
  remarks?: string;
}
