export type PaymentOrder = {
  id: string;
  solution: string;
  approved: boolean;
  amount: number;
  currency: string;
  description: string;
};

export function getWisePaymentUrl() {
  return process.env.WISE_BUSINESS_PAYMENT_URL || '';
}

export function isPaymentsEnabled() {
  return process.env.PAYMENTS_ENABLED === 'true';
}

export function createPaymentOrder(data: { solution: string; amount: number; description: string }): PaymentOrder {
  return {
    id: `order_${Date.now()}`,
    solution: data.solution,
    approved: false,
    amount: data.amount,
    currency: 'USD',
    description: data.description
  };
}

export function canRenderPaymentButton(order: PaymentOrder) {
  return isPaymentsEnabled() && order.approved && Boolean(getWisePaymentUrl());
}
