import { Page, Locator } from "@playwright/test";
import {
  CreditCardData,
  defaultCreditCardData,
} from "../test-data/credit-card.data";
import { parsePrice } from "../utils/price.utils";

interface AddressData {
  street: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  houseNumber: string;
}

const defaultBillingAddressData: AddressData = {
  street: "123 Main Street",
  city: "New York",
  state: "New York",
  country: "Austria",
  postalCode: "1010",
  houseNumber: "42",
};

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

  constructor(page: Page) {
    this.page = page;
    this.productTitle = this.page.getByTestId("product-title");
    this.proceedButton = this.page.getByTestId("proceed-1");
    this.proceedButton1 = this.page.getByTestId("proceed-2");
    this.productPrice = this.page.getByTestId("product-price");
    this.streetField = this.page.getByTestId("street");
    this.cityField = this.page.getByTestId("city");
    this.stateField = this.page.getByTestId("state");
    this.countryDropdown = this.page.getByTestId("country");
    this.postalCodeField = this.page.getByTestId("postal_code");
    this.houseField = this.page.getByTestId("house_number");
    this.proceedButton2 = this.page.getByTestId("proceed-3");
    this.paymentDropdown = this.page.getByTestId("payment-method");
    this.ccNumber = this.page.getByTestId("credit_card_number");
    this.expDate = this.page.getByTestId("expiration_date");
    this.cvv = this.page.getByTestId("cvv");
    this.cardHolderName = this.page.getByTestId("card_holder_name");
    this.checkPaymentBtn = this.page.getByTestId("finish");
    this.paymentSuccess = this.page.getByTestId("payment-success-message");
  }
  async cartInfo() {
    const cartProductTitle = await this.productTitle.innerText();
    const cartProductPrice = await this.productPrice.innerText();

    return {
      cartProductName: cartProductTitle.trim(),
      cartProductPrice: parsePrice(cartProductPrice),
    };
  }
  async fillMissingBillingAddressFields(
    addressData: AddressData = defaultBillingAddressData,
  ) {
    if (!(await this.cityField.inputValue())) {
      await this.cityField.fill(addressData.city);
    }

    if (!(await this.stateField.inputValue())) {
      await this.stateField.fill(addressData.state);
    }

    if (!(await this.postalCodeField.inputValue())) {
      await this.postalCodeField.fill(addressData.postalCode);
    }

    if (!(await this.houseField.inputValue())) {
      await this.houseField.fill(addressData.houseNumber);
    }

    if (!(await this.countryDropdown.inputValue())) {
      await this.countryDropdown.selectOption({
        label: addressData.country,
      });
    }
  }

  async selectPaymentMethod(cardData: CreditCardData = defaultCreditCardData) {
    const paymentValue = await this.paymentDropdown.inputValue();

    if (!paymentValue) {
      await this.paymentDropdown.selectOption({
        label: "Credit Card",
      });
    }

    await this.ccNumber.fill(cardData.cardNumber);
    await this.expDate.fill(cardData.expirationDate);
    await this.cvv.fill(cardData.cvv);
    await this.cardHolderName.fill(cardData.cardHolderName);

    await this.checkPaymentBtn.click();
  }
}
