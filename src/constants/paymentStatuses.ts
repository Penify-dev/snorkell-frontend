import { Priority } from './enums/priorities';

export interface PaymentStatus {
  id: number;
  name: string;
  priority: Priority;
}

export const paymentStatuses: PaymentStatus[] = [
  {
    id: 1,
    name: 'paymentHistory.status.complete',
    priority: Priority.LOW,
  },
  {
    id: 2,
    name: 'paymentHistory.status.active',
    priority: Priority.INFO,
  },
  {
    id: 3,
    name: 'paymentHistory.status.pending',
    priority: Priority.MEDIUM,
  },
  {
    id: 4,
    name: 'paymentHistory.status.failed',
    priority: Priority.HIGH,
  },
];
