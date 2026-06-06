import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Injectable()
export class ClientsService {
  constructor(
    private prisma: PrismaService,
  ) {}

  async create(dto: CreateClientDto) {
    const count =
      await this.prisma.client.count();

    const clientCode = `CLI-${String(
      count + 1,
    ).padStart(5, '0')}`;

    return this.prisma.client.create({
      data: {
        clientCode,
        ...dto,
      },
    });
  }

  async findAll() {
    return this.prisma.client.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const client =
      await this.prisma.client.findUnique({
        where: { id },
      });

    if (!client) {
      throw new NotFoundException(
        'Client not found',
      );
    }

    return client;
  }

  async update(
    id: string,
    dto: UpdateClientDto,
  ) {
    await this.findOne(id);

    return this.prisma.client.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.client.delete({
      where: { id },
    });
  }
}