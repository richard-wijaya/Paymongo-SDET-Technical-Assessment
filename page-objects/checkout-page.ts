import { BasePage } from './base-page';

export class CheckoutPage extends BasePage {
    protected url = '/';
    private fieldEmail = 'input[name="email"]';
    private fieldCardNumber = 'input[name="cardNumber"]'
    private fieldExpiry = 'input[name="expiry"]';
    private fieldCVV = 'input[name="cvv"]'
    private fieldAmount = 'input[name="amount"]';
    private submitButton = 'button[type="submit"]';

    async isLoaded(): Promise<boolean> {
        return await this.isElementVisible('button[type="submit"]');
    }

    /**
     * Fill checkout form with provided data
     */
    async fillCheckoutForm(data: {
        email: string;
        cardNumber: string;
        expiry: string;
        cvv: string;
        amount: string;
    }): Promise<void> {
        await this.fillField(this.fieldEmail, data.email);
        await this.fillField(this.fieldCardNumber, data.cardNumber);
        await this.fillField(this.fieldExpiry, data.expiry);
        await this.fillField(this.fieldCVV, data.cvv);
        await this.fillField(this.fieldAmount, data.amount);
    }

    /**
     * Click submit button to process payment
     */
    async submitForm(): Promise<void> {
        await this.clickElement(this.submitButton);
    }

    /**
     * Validate that all necessary elements for page are loaded
     */

    async validateCheckoutPageLoaded(): Promise<void> {
        await this.validatePageElements([
            this.fieldEmail,
            this.fieldCardNumber,
            this.fieldExpiry,
            this.fieldCVV,
            this.fieldAmount,
            this.submitButton,
        ]);
    }
}
