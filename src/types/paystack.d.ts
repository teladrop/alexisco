declare module "@paystack/inline-js" {
  interface CustomField {
    display_name: string;
    variable_name: string;
    value: string;
  }

  interface TransactionOptions {
    key: string;
    email: string;
    amount: number;
    currency?: string;
    ref?: string;
    metadata?: {
      custom_fields?: CustomField[];
      [key: string]: unknown;
    };
    onSuccess?: (transaction: { reference: string; status: string }) => void;
    onCancel?: () => void;
    onLoad?: () => void;
  }

  class PaystackPop {
    newTransaction(options: TransactionOptions): void;
    cancelTransaction(): void;
  }

  export default PaystackPop;
}
