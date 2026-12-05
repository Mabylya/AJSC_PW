import { Page, Locator } from '@playwright/test';

export class CartPage {
    page: Page;
    productTitle: Locator;
    proceedButton: Locator;
    proceedButton1: Locator;
    productPrice: Locator;
    streetField: Locator;
    cityField: Locator;
    stateField: Locator;
    countryDropdown: Locator;
    postalCodeField: Locator;
    houseField: Locator;
    proceedButton2: Locator;
    paymentDropdown: Locator;
    ccNumber: Locator;
    expDate: Locator;
    cvv: Locator;
    cardHolderName: Locator;
    checkPaymentBtn: Locator;
    paymentSuccess: Locator;



constructor(page: Page){
    this.page = page;
    this.productTitle = this.page.getByTestId('product-title');
    this.proceedButton = this.page.getByTestId('proceed-1');
    this.proceedButton1 = this.page.getByTestId('proceed-2');
    this.productPrice = this.page.getByTestId('product-price');
    this.streetField = this.page.getByTestId('street');
    this. cityField = this.page.getByTestId('city');
    this.stateField = this.page.getByTestId('state');
    this.countryDropdown = this.page.getByTestId('country');
    this.postalCodeField = this.page.getByTestId('postal_code');
    this.houseField = this.page.getByTestId('house_number');
    this.proceedButton2 = this.page.getByTestId('proceed-3');
    this.paymentDropdown = this.page.getByTestId('payment-method');
    this.ccNumber = this.page.getByTestId('credit_card_number');
    this.expDate = this.page.getByTestId('expiration_date');
    this.cvv = this.page.getByTestId('cvv');
    this.cardHolderName = this.page.getByTestId('card_holder_name');
    this.checkPaymentBtn = this.page.getByTestId('finish');
    this.paymentSuccess = this.page.getByTestId('payment-success-message');
}
    async cartInfo (){
        const cartProductTitle = await this.productTitle.innerText();
        const cartProductPrice = await this.productPrice.innerText();

         return {
    cartProductName: cartProductTitle.trim(),
    cartProductPrice: Number(cartProductPrice.replace('$', '').trim())
  };
 
  }
  async fillMissingBillingAddressFields() {
        const fields = [
            { locator: this.streetField, value: '123 Main Street' },
            { locator: this.cityField, value: 'New York' },
            { locator: this.stateField, value: 'New York' },
            { locator: this.postalCodeField, value: '1010' },
            { locator: this.houseField, value: '42' },
        ];

        for (const field of fields) {
            const currentValue = await field.locator.inputValue();

            if (!currentValue.trim()) {
                await field.locator.fill(field.value);
            }
        }

        const countryValue = await this.countryDropdown.inputValue();

        if (!countryValue) {
            await this.countryDropdown.selectOption({
                label: 'Austria'
            });
        }
    }

    async selectPaymentMethod() {
       
        const paymentValue = await this.paymentDropdown.inputValue();

        if (!paymentValue) {
            await this.paymentDropdown.selectOption({
                label: 'Credit Card'
            });
        }
        await this.ccNumber.fill('1111-1111-1111-1111');

    const expiration = new Date();
    expiration.setMonth(expiration.getMonth() + 3);

    const month = String(expiration.getMonth() + 1).padStart(2, '0');
    const year = expiration.getFullYear();

    const expirationValue = `${month}/${year}`;

    await this.expDate.fill(expirationValue);
    await this.cvv.fill('111');
    await this.cardHolderName.fill('Test User');

    await this.checkPaymentBtn.click();


    }
}
