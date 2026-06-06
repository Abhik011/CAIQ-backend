import { Module } from '@nestjs/common';
import { IncomeTaxController } from './income-tax.controller';
import { IncomeTaxService } from './income-tax.service';

@Module({
  controllers: [IncomeTaxController],
  providers: [IncomeTaxService],
})
export class IncomeTaxModule {}