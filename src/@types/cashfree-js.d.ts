declare module '@cashfreepayments/cashfree-js' {
  // Module declarations go here
  export function load(options: any): Promise<any>;
  export interface CashFree {
    checkout(options: any): void;
  }
}
