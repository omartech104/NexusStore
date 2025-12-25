import { Module } from '@nestjs/common';
import { StoreController } from './store.controller';
import { StoreService } from './store.service';
import { PaymentService } from './payment.service';

@Module({
  controllers: [StoreController],
  providers: [StoreService, PaymentService],
})
export class StoreModule {}
