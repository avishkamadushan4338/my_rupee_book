import { Module } from '@nestjs/common';
import { CommonModule } from './common/common.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { WalletsModule } from './wallets/wallets.module';
import { TransactionsModule } from './transactions/transactions.module';
import { CategoriesModule } from './categories/categories.module';
import { BudgetsModule } from './budgets/budgets.module';
import { GoalsModule } from './goals/goals.module';
import { FinanceEngineModule } from './finance-engine/finance-engine.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { InsightsModule } from './insights/insights.module';
import { AiModule } from './ai/ai.module';
import { RecurringModule } from './recurring/recurring.module';
import { NotificationsModule } from './notifications/notifications.module';
import { ReportsModule } from './reports/reports.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
    CommonModule,
    AuthModule,
    UsersModule,
    WalletsModule,
    TransactionsModule,
    CategoriesModule,
    BudgetsModule,
    GoalsModule,
    FinanceEngineModule,
    AnalyticsModule,
    InsightsModule,
    AiModule,
    RecurringModule,
    NotificationsModule,
    ReportsModule,
    HealthModule,
  ],
})
export class AppModule {}
