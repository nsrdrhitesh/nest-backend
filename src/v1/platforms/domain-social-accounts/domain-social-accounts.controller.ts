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
} from '@nestjs/common';
import { DomainSocialAccountsService } from './domain-social-accounts.service';
import { CreateDomainSocialAccountDto } from './dto/create-domain-social-accounts.dto';
import { UpdateDomainSocialAccountDto } from './dto/update-domain-social-accounts.dto';
import { DomainSocialAccountQueryDto } from './dto/domain-social-accounts-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { DomainSocialAccount } from './entities/domain-social-accounts.entity';
import { Public } from '../../auth/decorators/public.decorator';

@Controller('v1/domain/social-accounts')
export class DomainSocialAccountsController {
  constructor(private readonly service: DomainSocialAccountsService) {}

  @Post()
  @Public()
  async create(@Body() createDto: CreateDomainSocialAccountDto): Promise<DomainSocialAccount> {
    return this.service.create(createDto);
  }

  @Get('/:p_id')
  @Public()
  async findAll(
    @Param('p_id') p_id: string,
    @Query() query: DomainSocialAccountQueryDto,
  ): Promise<PaginatedResponse<DomainSocialAccount>> {
    return this.service.findAll(p_id, query);
  }

  @Get(':p_id/:id')
  @Public()
  async findOne(@Param('id') id: string): Promise<DomainSocialAccount> {
    return this.service.findOne(+id);
  }

  @Patch(':id')
  @Public()
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateDomainSocialAccountDto,
  ): Promise<DomainSocialAccount> {
    return this.service.update(+id, updateDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    await this.service.remove(+id);
  }
}