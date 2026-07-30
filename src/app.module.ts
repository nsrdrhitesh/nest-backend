import { Module, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { APP_GUARD, APP_INTERCEPTOR, APP_FILTER } from '@nestjs/core';
import { CacheModule } from '@nestjs/cache-manager';

// Auth
import { AuthModule } from './v1/auth/auth.module';
import { JwtAuthGuard } from './v1/auth/jwt-auth.guard';
import { PermissionsGuard } from './v1/auth/permissions.guard';
import { PermissionsMiddleware } from './v1/common/middleware/permissions.middleware';

// Existing modules
import { BlogsModule } from './v1/blogs/blogs.module';
import { StaffModule } from './v1/staff/staff.module';
import { PlatformsModule } from './v1/platforms/platforms.module';
import { RolesModule } from './v1/roles/roles.module';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { PermissionsModule } from './v1/permissions/permissions.module';
import { DomainBrandingModule } from './v1/platforms/domain-branding/domain-branding.module';
import { DomainPaymentConfigModule } from './v1/platforms/domain-payment-config/domain-payment-config.module';
import { DomainSeoCodesModule } from './v1/platforms/domain-seo-codes/domain-seo-codes.module';
import { DomainSocialAccountsModule } from './v1/platforms/domain-social-accounts/domain-social-accounts.module';
import { MemberGetsModule } from './v1/member/member-gets/member-gets.module';
import { MemberPostsModule } from './v1/member/member-posts/member-posts.module';
import { PlansModule } from './v1/plans/plans/plans.module';
import { PlanFeaturesModule } from './v1/plans/plan-features/plan-features.module';
import { PlanOffersModule } from './v1/plans/plan-offers/plan-offers.module';
import { OfferConditionsModule } from './v1/plans/offer-conditions/offer-conditions.module';
import { DurationsModule } from './v1/plans/durations/durations.module';
import { GstSettingsModule } from './v1/plans/gst-settings/gst-settings.module';
import { WhatsAppCredentialsModule } from './v1/platforms/whatsapp-credentials/whatsapp-credentials.module';
import { PushCredentialsModule } from './v1/platforms/push-credentials/push-credentials.module';
import { SchedulersModule } from './v1/scheduled-campaigns/schedulers/schedulers.module';
import { WhatsAppMessagesModule } from './v1/scheduled-campaigns/whatsapp-messages/whatsapp-messages.module';
import { PushNotificationsModule } from './v1/scheduled-campaigns/push-notification/push-notification.module';
import { MemberConditionsModule } from './v1/scheduled-campaigns/member-condition/member-condition.module';
import { ScheduledCampaignsModule } from './v1/scheduled-campaigns/scheduled-campaigns.module';
import { MemberAdminModule } from './v1/member/field-forms/field-forms.module';
import { MemberFieldsModule } from './v1/member/form-fields/member-fields/member-fields.module';
import { PlatformMemberFieldsModule } from './v1/member/form-fields/platform-member-fields/platform-member-fields.module';
import { DashboardModule } from './v1/dashboard/dashboard.module';
import { validationSchema } from './config/validation.schema';
import { StaffPlatform } from './v1/permissions/entities/staff-platform.entity';

import { PaymentModule } from './v1/payment/payment.module';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validationSchema,
      validationOptions: {
        allowUnknown: true,
        abortEarly: false,
      },
    }),
    CacheModule.register({
      isGlobal: true,
      ttl: 0,
      max: 100,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get('DB_HOST'),
        port: configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_DATABASE'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: false,
        logging: configService.get('NODE_ENV') === 'development',
      }),
      inject: [ConfigService],
    }),

    // ─── Auth (must be first) ─────────────────────────────────────────────────
    AuthModule,

    // ─── Feature Modules ──────────────────────────────────────────────────────
    StaffModule,
    BlogsModule,
    PlatformsModule,
    RolesModule,
    PermissionsModule,
    StaffPlatform,
    DomainBrandingModule,
    DomainPaymentConfigModule,
    DomainSeoCodesModule,
    DomainSocialAccountsModule,
    MemberGetsModule,
    MemberPostsModule,
    PlatformsModule,
    PlansModule,
    PlanFeaturesModule,
    PlanOffersModule,
    OfferConditionsModule,
    DurationsModule,
    GstSettingsModule,
    WhatsAppCredentialsModule,
    PushCredentialsModule,
    SchedulersModule,
    WhatsAppMessagesModule,
    PushNotificationsModule,
    MemberConditionsModule,
    ScheduledCampaignsModule,
    MemberAdminModule,
    PaymentModule,
    DashboardModule,
    MemberFieldsModule,
    PlatformMemberFieldsModule,
  ],
  controllers: [],
  providers: [
    // ─── Global JWT Auth Guard (protects ALL routes by default) ──────────────
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    // ─── Global Permissions Guard (checks resource+action per route) ──────────
    {
      provide: APP_GUARD,
      useClass: PermissionsGuard,
    },
    // ─── Global Response Interceptor ─────────────────────────────────────────
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
    // ─── Global Exception Filter ─────────────────────────────────────────────
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    // Apply permissions middleware to all API routes (loads permissions into req)
    consumer
      .apply(PermissionsMiddleware)
      .forRoutes({ path: 'api/*', method: RequestMethod.ALL });
  }
}