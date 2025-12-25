import { Controller, Post, Body, Get } from '@nestjs/common';
import { StoreService } from './store.service';
import { type OrderDTO } from './dto/create-order.dto'; // The DTO we planned

@Controller('store') // This makes all routes start with /store
export class StoreController {
  // NestJS injects the StoreService here
  constructor(private readonly storeService: StoreService) {}

  @Post('buy')
  buyItem(@Body() OrderDto: OrderDTO) {
    // We pass the data from the request body to our service
    return this.storeService.processPurchase(OrderDto);
  }

  @Get('balance')
  checkBalance() {
    // We can also reach through to the payment logic via the service
    // Note: In a real app, you'd likely call a method on storeService
    // that then calls the paymentService.
    return { balance: 'Check console for current balance logic' };
  }
}
