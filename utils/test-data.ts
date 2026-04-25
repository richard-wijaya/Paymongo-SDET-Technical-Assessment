export const TEST_DATA = {
    email: 'automation.test@example.com',
    validCard: {
        cardNumber: '4242 4242 4242 4242',
        cardNumberRaw: '4242424242424242',
        expiry: '12/26',
        cvv: '123',
        amount: 100,
    },
    invalidCard: {
        cardNumber: '1234567890123456',
    },
} as const;