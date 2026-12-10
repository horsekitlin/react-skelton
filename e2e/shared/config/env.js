export const config = {
  baseUrl: process.env.BASE_URL || 'http://localhost:5173',
  testAccount: {
    phone: process.env.TEST_PHONE || '',
    password: process.env.TEST_PASSWORD || '',
  },
};
