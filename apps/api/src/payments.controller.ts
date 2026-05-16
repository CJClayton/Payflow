import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreatePaymentRequest } from '@payflow/shared';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post()
  createPayment(@Body() body: CreatePaymentRequest) {
    return this.paymentsService.createPayment({
      customerId: body.customerId,
      merchantId: body.merchantId,
      amount: Number(body.amount),
      currency: 'GBP',
      instalments: Number(body.instalments),
    });
  }

  @Get()
  listPayments() {
    return this.paymentsService.listPayments();
  }

  @Get(':id')
  getPayment(@Param('id') id: string) {
    return this.paymentsService.getPayment(id);
  }
}
