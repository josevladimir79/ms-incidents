import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateIncidentDto } from './dto/create-incident.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Incident } from './entities/incident.entity';
import { Repository } from 'typeorm';
import { Logger } from '@nestjs/common';

@Injectable()
export class IncidentsService {
  private readonly logger = new Logger('IncidentsService');

  constructor(
    @InjectRepository(Incident)
    private incidentRepository: Repository<Incident>,
  ) {}

  async create(createIncidentDto: CreateIncidentDto, user: string) {
    try {
      createIncidentDto.createdBy = user;
      const incidentInstance: Incident =
        this.incidentRepository.create(createIncidentDto);
      await this.incidentRepository.save(incidentInstance);
      return incidentInstance;
    } catch (error) {
      this.handleError(error);
    }
  }

  private handleError(error: any) {
    if (error.code === '23505') throw new BadRequestException(error.detail);

    this.logger.error(error);
    throw new InternalServerErrorException(
      'Unexpected error. Check server logs for more details.',
    );
  }
}
