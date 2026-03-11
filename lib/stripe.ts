export const stripe = {
  paymentIntents: {
    async create(input: { amount: number; currency: string; metadata?: Record<string, string> }) {
      return {
        id: `pi_demo_${Math.random().toString(36).slice(2, 10)}`,
        client_secret: `demo_secret_${input.amount}`,
      };
    },
  },
};
