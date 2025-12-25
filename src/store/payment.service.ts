import { Injectable } from '@nestjs/common';

@Injectable()
export class PaymentService {
  private balance = 1000; // Starting with some "fake" gold

  deduct(amount: number): boolean {
    if (this.balance >= amount) {
      this.balance -= amount;
      console.log(`Payment Successful! Remaining balance: ${this.balance}`);
      return true;
    }

    console.log('Payment Failed: Not enough gold!');
    return false;
  }

  getBalance(): number {
    return this.balance;
  }
}
