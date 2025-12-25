import { Injectable } from '@nestjs/common';
import { PaymentService } from './payment.service';
// Assuming you have a DTO file or interface
import { OrderDTO } from './dto/create-order.dto';

@Injectable()
export class StoreService {
  // NestJS automatically finds PaymentService and gives it to us here
  constructor(private readonly paymentService: PaymentService) {}

  processPurchase(order: OrderDTO) {
    console.log(`Processing order for: ${order.itemName}...`);

    // We use the injected service here
    const isPaid = this.paymentService.deduct(order.price);

    if (isPaid) {
      return {
        status: 'Success',
        message: `You bought a ${order.itemName}!`,
      };
    } else {
      return {
        status: 'Failed',
        message: 'Transaction declined.',
      };
    }
  }
}
