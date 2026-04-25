import { test, expect } from '@playwright/test';
import { ApiHelper } from '../../utils/api-helper';
import { API_ENDPOINTS } from '../../utils/api-endpoints';
import { TEST_DATA } from '../../utils/test-data';

test.describe('API - Health Check ', () => {
    let api: ApiHelper;

    test.beforeAll(async ({ request }) => {
        api = new ApiHelper(request);
    });

    test('should return healthy status', async () => {
        const response = await api.get(API_ENDPOINTS.health);

        expect(response.headers()['content-type']).toContain('application/json');

        const body = await api.validateAndGetJson(response, 200);
        expect(body.status).toBe('healthy');
        expect(body.message).toBe('Server is running');
    });
});

test.describe('API - Email Validation', () => {
    let api: ApiHelper;

    test.beforeAll(async ({ request }) => {
        api = new ApiHelper(request);
    });

    test('should return 500 as soft-fail behavior', async () => {
        const response = await api.post(API_ENDPOINTS.validateEmail, { email: TEST_DATA.email });

        expect(response.headers()['content-type']).toContain('application/json');

        const body = await api.validateAndGetJson(response, 500);
        expect(body.error).toBe('Email validation service temporarily unavailable');
    });
});

test.describe('API - Card Validation', () => {
    let api: ApiHelper;

    test.beforeAll(async ({ request }) => {
        api = new ApiHelper(request);
    });

    test('should return valid for a card that passes Luhn check', async () => {
        const response = await api.post(API_ENDPOINTS.validateCard, { cardNumber: TEST_DATA.validCard.cardNumberRaw });

        expect(response.headers()['content-type']).toContain('application/json');

        const body = await api.validateAndGetJson(response, 200);
        expect(body.valid).toBe(true);
        expect(body.message).toBe('Card number validated');
    });

    test('should return invalid for a card that fails Luhn check', async () => {
        const response = await api.post(API_ENDPOINTS.validateCard, { cardNumber: TEST_DATA.invalidCard.cardNumber });

        expect(response.headers()['content-type']).toContain('application/json');

        const body = await api.validateAndGetJson(response, 200);
        expect(body.valid).toBe(false);
        expect(body.message).toBe('Invalid card number (Luhn check failed)');
    });
});

test.describe('API - Checkout', () => {
    let api: ApiHelper;

    test.beforeAll(async ({ request }) => {
        api = new ApiHelper(request);
    });

    test('should process payment successfully', async () => {
        const response = await api.post(API_ENDPOINTS.checkout, {
            cardNumber: TEST_DATA.validCard.cardNumber,
            expiry: TEST_DATA.validCard.expiry,
            cvv: TEST_DATA.validCard.cvv,
            amount: TEST_DATA.validCard.amount,
        });

        expect(response.headers()['content-type']).toContain('application/json');

        const body = await api.validateAndGetJson(response, 200);
        expect(body.status).toBe('success');
        expect(body.message).toBe('Payment processed successfully!');
    });
});