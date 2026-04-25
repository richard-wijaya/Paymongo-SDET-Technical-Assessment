import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../../page-objects/checkout-page';

test.describe('Web Automation Example', () => {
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
            email: 'automation.test@example.com',
            cardNumber: '4242 4242 4242 4242',
            expiry: '12/26',
            cvv: '123',
            amount: '100',
        });
        await checkoutPage.submitForm();

        // Assert that success message is displayed after form submission
        await checkoutPage.waitForText('Payment processed successfully', 10000);
    });
});

test.describe('E-commerce Checkout Example', () => {
    test('should handle checkout flow', async ({ page }) => {
        // Example test for generic e-commerce checkout
        test.skip(true, 'Implement based on your actual checkout flow');

        // Navigate to checkout page
        await page.goto('/checkout');

        // Fill shipping information
        await page.fill('[name="firstName"]', 'John');
        await page.fill('[name="lastName"]', 'Doe');
        await page.fill('[name="email"]', 'john.doe@example.com');
        await page.fill('[name="address"]', '123 Test Street');

        // Fill payment information (use your test card numbers)
        await page.fill('[data-testid="card-number"]', '4111111111111111');
        await page.fill('[data-testid="expiry"]', '12/25');
        await page.fill('[data-testid="cvc"]', '123');

        // Submit order
        await page.click('[data-testid="submit-button"]');

        // Wait for order confirmation
        await expect(page.locator('[data-testid="order-confirmation"]')).toBeVisible({
            timeout: 10000,
        });
    });
});