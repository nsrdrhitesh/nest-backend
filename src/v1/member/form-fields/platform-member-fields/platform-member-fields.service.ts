import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlatformMemberField } from '../entities/platform-member-field.entity';
import { CreatePlatformMemberFieldDto } from '../dto/create-platform-member-field.dto';
import { UpdatePlatformMemberFieldDto } from '../dto/update-platform-member-field.dto';
import { MemberFieldsService } from '../member-fields/member-fields.service';

@Injectable()
export class PlatformMemberFieldsService {
  constructor(
    @InjectRepository(PlatformMemberField)
    private platformMemberFieldRepository: Repository<PlatformMemberField>,
    private memberFieldsService: MemberFieldsService,
  ) {}

  async findAll(): Promise<PlatformMemberField[]> {
    return this.platformMemberFieldRepository.find();
  }

  async findOne(id: number): Promise<PlatformMemberField> {
    const assignment = await this.platformMemberFieldRepository.findOne({ where: { id } });
    if (!assignment) {
      throw new NotFoundException(`Platform member field assignment with ID ${id} not found`);
    }
    return assignment;
  }

  async findByPlatform(platformId: number, formTypeId?: number): Promise<any[]> {
    const query = this.platformMemberFieldRepository
      .createQueryBuilder('pmf')
      .where('pmf.platformId = :platformId', { platformId });

    if (formTypeId) {
      query.andWhere(
        '(pmf.formTypeId = :formTypeId OR pmf.formTypeId = :both)',
        { formTypeId, both: 3 }
      );
    }

    const assignments = await query.getMany();
    
    // Get member field details for each assignment
    const results = await Promise.all(
      assignments.map(async (assignment) => {
        const memberField = await this.memberFieldsService.findOne(assignment.memberFieldId);
        return {
          id: assignment.id,
          platformId: assignment.platformId,
          memberFieldId: assignment.memberFieldId,
          formTypeId: assignment.formTypeId,
          memberField: {
            id: memberField.id,
            name: memberField.name,
            fieldKey: memberField.fieldKey,
          },
          createdAt: assignment.createdAt,
          updatedAt: assignment.updatedAt,
        };
      })
    );

    return results;
  }

  async create(createDto: CreatePlatformMemberFieldDto): Promise<PlatformMemberField> {
    // Check if assignment already exists
    const existing = await this.platformMemberFieldRepository.findOne({
      where: {
        platformId: createDto.platformId,
        memberFieldId: createDto.memberFieldId,
      },
    });

    if (existing) {
      throw new ConflictException('This member field is already assigned to the platform');
    }

    // Verify member field exists
    await this.memberFieldsService.findOne(createDto.memberFieldId);

    const assignment = this.platformMemberFieldRepository.create(createDto);
    return this.platformMemberFieldRepository.save(assignment);
  }

  async update(id: number, updateDto: UpdatePlatformMemberFieldDto): Promise<PlatformMemberField> {
    const assignment = await this.findOne(id);
    
    if (updateDto.memberFieldId && updateDto.memberFieldId !== assignment.memberFieldId) {
      await this.memberFieldsService.findOne(updateDto.memberFieldId);
      
      // Check for duplicate if changing member field
      if (updateDto.platformId || updateDto.platformId === undefined) {
        const platformId = updateDto.platformId || assignment.platformId;
        const existing = await this.platformMemberFieldRepository.findOne({
          where: {
            platformId,
            memberFieldId: updateDto.memberFieldId,
          },
        });
        if (existing && existing.id !== id) {
          throw new ConflictException('This member field is already assigned to the platform');
        }
      }
    }

    Object.assign(assignment, updateDto);
    return this.platformMemberFieldRepository.save(assignment);
  }

  async delete(id: number): Promise<void> {
    const result = await this.platformMemberFieldRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Platform member field assignment with ID ${id} not found`);
    }
  }
}