import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MemberField } from '../entities/member-field.entity';
import { CreateMemberFieldDto } from '../dto/create-member-field.dto';
import { UpdateMemberFieldDto } from '../dto/update-member-field.dto';

@Injectable()
export class MemberFieldsService {
  constructor(
    @InjectRepository(MemberField)
    private memberFieldRepository: Repository<MemberField>,
  ) {}

  async findAll(): Promise<MemberField[]> {
    return this.memberFieldRepository.find();
  }

  async findOne(id: number): Promise<MemberField> {
    const field = await this.memberFieldRepository.findOne({ where: { id } });
    if (!field) {
      throw new NotFoundException(`Member field with ID ${id} not found`);
    }
    return field;
  }

  async create(createDto: CreateMemberFieldDto): Promise<MemberField> {
    const field = this.memberFieldRepository.create(createDto);
    return this.memberFieldRepository.save(field);
  }

  async update(id: number, updateDto: UpdateMemberFieldDto): Promise<MemberField> {
    const field = await this.findOne(id);
    Object.assign(field, updateDto);
    return this.memberFieldRepository.save(field);
  }

  async delete(id: number): Promise<void> {
    const result = await this.memberFieldRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Member field with ID ${id} not found`);
    }
  }
}