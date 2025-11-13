/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Test, TestingModule } from '@nestjs/testing';
import { MenusService } from './menus.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Menu } from '../menus/entities/menu.entity';
import { TreeRepository } from 'typeorm';

describe('MenusService', () => {
  let service: MenusService;
  let mockRepo: jest.Mocked<TreeRepository<Menu>>;

  beforeEach(async () => {
    mockRepo = {
      findTrees: jest.fn(),
      // Mock other methods
    } as any;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MenusService,
        { provide: getRepositoryToken(Menu), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<MenusService>(MenusService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should find all trees', async () => {
    mockRepo.findTrees.mockResolvedValue([]);
    expect(await service.findTrees()).toEqual([]);
  });
});
