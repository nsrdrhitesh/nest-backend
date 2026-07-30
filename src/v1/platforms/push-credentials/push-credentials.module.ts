import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PushCredentialsService } from './push-credentials.service';
import { PushCredentialsController } from './push-credentials.controller';
import { PushCredential } from './entities/push-credentials.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PushCredential])],
  controllers: [PushCredentialsController],
  providers: [PushCredentialsService],
  exports: [PushCredentialsService],
})
export class PushCredentialsModule {}