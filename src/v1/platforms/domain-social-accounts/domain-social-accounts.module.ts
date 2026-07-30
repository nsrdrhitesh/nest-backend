import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DomainSocialAccountsService } from './domain-social-accounts.service';
import { DomainSocialAccountsController } from './domain-social-accounts.controller';
import { DomainSocialAccount } from './entities/domain-social-accounts.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DomainSocialAccount])],
  controllers: [DomainSocialAccountsController],
  providers: [DomainSocialAccountsService],
  exports: [DomainSocialAccountsService], // optional
})
export class DomainSocialAccountsModule {}