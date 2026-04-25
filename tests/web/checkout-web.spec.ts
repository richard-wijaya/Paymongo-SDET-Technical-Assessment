import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../../page-objects/checkout-page';
import { TEST_DATA } from '../../utils/test-data';

test.describe('UI - Checkout Page', () => {
    let checkoutPage: CheckoutPage;

    test.beforeEach(async ({ page }) => {
        checkoutPage = new CheckoutPage(page);
        await checkoutPage.goto();
    });

    test('should load homepage successfully', async () => {
        // Validate page title
        expect(await checkoutPage.getTitle()).toBe('Payment Checkout App');
        
        // Validate that all necessary elements are loaded
        await checkoutPage.validateCheckoutPageLoaded();
    });

    test('should handle form submission', async () => {
        // Validate that all necessary elements are loaded
        await checkoutPage.validateCheckoutPageLoaded();

        //Submit form with test data
        await checkoutPage.fillCheckoutForm({
            email: TEST_DATA.email,
            cardNumber: TEST_DATA.validCard.cardNumber,
            expiry: TEST_DATA.validCard.expiry,
            cvv: TEST_DATA.validCard.cvv,
            amount: String(TEST_DATA.validCard.amount),
        });
        await checkoutPage.submitForm();

        // Assert that success message is displayed after form submission
        await checkoutPage.waitForText('Payment processed successfully', 10000);
    });

    test('should show validation error for invalid card number', async () => {
        // Validate that all necessary elements are loaded
        await checkoutPage.validateCheckoutPageLoaded();

        //Submit form with invalid card number
        await checkoutPage.fillCheckoutForm({
            email: TEST_DATA.email,
            cardNumber: TEST_DATA.invalidCard.cardNumber,
            expiry: TEST_DATA.validCard.expiry,
            cvv: TEST_DATA.validCard.cvv,
            amount: String(TEST_DATA.validCard.amount),
        });
        await checkoutPage.submitForm();

        // Assert that error message is displayed for invalid card number
        await checkoutPage.waitForText('Please enter a valid card number', 10000);
    });
});