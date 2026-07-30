import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
} from '@nestjs/common';
import { PushNotificationsService } from './push-notification.service';
import { CreatePushNotificationDto } from './dto/create-push-notification.dto';
import { UpdatePushNotificationDto } from './dto/update-push-notification.dto';
import { PushNotificationsQueryDto } from './dto/push-notifications-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { PushNotification } from '../entities/push-notification.entity';
import { Public } from '../../auth/decorators/public.decorator';
// import { Public } from 'src/v1/auth/decorators/public.decorator';

@Controller('v1/scheduled-campaigns/push-notifications')
export class PushNotificationsController {
  constructor(private readonly service: PushNotificationsService) {}

  @Post()
  @Public()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createDto: CreatePushNotificationDto): Promise<PushNotification> {
    return this.service.create(createDto);
  }

  @Get(':platformId')
  @Public()
  findAll(
    @Param('platformId', ParseIntPipe) platformId: number,
    @Query() query: PushNotificationsQueryDto,
  ): Promise<PaginatedResponse<PushNotification>> {
    return this.service.findAll(platformId, query);
  }

  @Get('stats/:platformId')
  @Public()
  getStats(@Param('platformId', ParseIntPipe) platformId: number): Promise<any> {
    return this.service.getStats(platformId);
  }

  @Get(':platformId/:id')
  @Public()
  findOne(@Param('id', ParseIntPipe) id: number): Promise<PushNotification> {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Public()
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePushNotificationDto,
  ): Promise<PushNotification> {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.remove(id);
  }
}