import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  ParseIntPipe,
  Query,
  Res,
} from '@nestjs/common';
import { PaymentService } from './payment.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { VerifyPaymentDto } from './dto/verify-payment.dto';
import { Public } from '../auth/decorators/public.decorator';
import type { Response } from 'express';

@Controller('v1/payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('create-order')
  @Public()
  async createOrder(@Body() dto: CreateOrderDto) {
    return this.paymentService.createOrder(dto);
  }

  @Post('verify')
  @Public()
  async verifyPayment(@Body() dto: VerifyPaymentDto) {
    return this.paymentService.verifyPayment(dto);
  }

  @Get('history/:memberId')
  @Public()
  async getPaymentHistory(@Param('memberId', ParseIntPipe) memberId: number) {
    return this.paymentService.getPaymentHistory(memberId);
  }

  @Get('member-plan-details/:memberId')
  @Public()
  async getMemberPlanDetails(@Param('memberId', ParseIntPipe) memberId: number) {
    return this.paymentService.getMemberPlanDetails(memberId);
  }

  @Get('invoices/:memberId')
  @Public()
  async getMemberInvoices(
    @Param('memberId', ParseIntPipe) memberId: number,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.paymentService.getAllInvoices(memberId, page, limit);
  }

  @Get('invoice/:invoiceId/:memberId')
  @Public()
  async getInvoiceById(
    @Param('invoiceId', ParseIntPipe) invoiceId: number,
    @Param('memberId', ParseIntPipe) memberId: number,
  ) {
    return this.paymentService.getInvoiceById(invoiceId, memberId);
  }

  @Get('invoice-download/:invoiceId/:memberId')
  @Public()
  async downloadInvoice(
    @Param('invoiceId', ParseIntPipe) invoiceId: number,
    @Param('memberId', ParseIntPipe) memberId: number,
    @Res() res: Response,
  ) {
    const pdfBuffer = await this.paymentService.generateInvoicePDF(invoiceId, memberId);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=invoice-${invoiceId}.pdf`);
    res.send(pdfBuffer);
  }
}