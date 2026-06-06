import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { AuthModule } from './auth/auth.module';
import { ClientsModule } from './clients/clients.module';
import { EmployeesModule } from './employees/employees.module';
import { DocumentsModule } from './documents/documents.module';
import { GstModule } from './gst/gst.module';
import { IncomeTaxModule } from './income-tax/income-tax.module';
import { ComplianceModule } from './compliance/compliance.module';
import { AuditsModule } from './audits/audits.module';
import { NoticesModule } from './notices/notices.module';
import { BillingModule } from './billing/billing.module';
import { AiModule } from './ai/ai.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    PrismaModule,
    AuthModule,
    UsersModule,
    ClientsModule,
    EmployeesModule,
    DocumentsModule,
    GstModule,
    IncomeTaxModule,
    ComplianceModule,
    AuditsModule,
    NoticesModule,
    BillingModule,
    AiModule,
    DashboardModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}