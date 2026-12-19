export interface CreditCardData {
  cardNumber: string;
  expirationDate: string;
  cvv: string;
  cardHolderName: string;
}

const expiration = new Date();
expiration.setMonth(expiration.getMonth() + 3);

const month = String(expiration.getMonth() + 1).padStart(2, "0");
const year = expiration.getFullYear();

export const defaultCreditCardData: CreditCardData = {
  cardNumber: "1111-1111-1111-1111",
  expirationDate: `${month}/${year}`,
  cvv: "111",
  cardHolderName: "Test User",
};
