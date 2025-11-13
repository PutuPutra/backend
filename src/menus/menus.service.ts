import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TreeRepository } from 'typeorm';
import { Menu } from './entities/menu.entity';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { MoveMenuDto } from './dto/move-menu.dto';
import { ReorderMenuDto } from './dto/reorder-menu.dto';

@Injectable()
export class MenusService {
  constructor(
    @InjectRepository(Menu)
    private readonly menuRepository: TreeRepository<Menu>,
  ) {}

  async findTrees(): Promise<Menu[]> {
    return this.menuRepository.findTrees();
  }

  async findOne(id: string): Promise<Menu> {
    const menu = await this.menuRepository.findOneBy({ id });
    if (!menu) throw new Error('Menu not found');
    return menu;
  }

  async create(createMenuDto: CreateMenuDto, parent?: Menu): Promise<Menu> {
    const menu = this.menuRepository.create({
      name: createMenuDto.name,
      systemCode: createMenuDto.systemCode,
      parentData: createMenuDto.parentData,
    });

    if (parent || createMenuDto.parentId) {
      const effectiveParent =
        parent || (await this.findOne(createMenuDto.parentId));
      menu.parent = effectiveParent;
      menu.depth = effectiveParent.depth + 1;
    } else {
      menu.depth = 0;
    }

    menu.sortOrder = 0; // Temporary; will normalize later
    const savedMenu = await this.menuRepository.save(menu);

    // Recursively create children if present
    if (createMenuDto.children && createMenuDto.children.length > 0) {
      for (const childDto of createMenuDto.children) {
        await this.create(childDto, savedMenu);
      }
    }

    // Normalize sort orders after all children are created
    await this.updateSortOrders(menu.parent?.id);

    return savedMenu;
  }

  async update(id: string, updateMenuDto: UpdateMenuDto): Promise<Menu> {
    const menu = await this.findOne(id);
    Object.assign(menu, updateMenuDto);
    return this.menuRepository.save(menu);
  }

  async remove(id: string): Promise<void> {
    const menu = await this.findOne(id);
    await this.menuRepository.remove(menu);
  }

  async move(id: string, moveMenuDto: MoveMenuDto): Promise<Menu> {
    const menu = await this.findOne(id);
    const newParent = await this.findOne(moveMenuDto.newParentId);
    menu.parent = newParent;
    menu.depth = newParent.depth + 1;
    await this.updateDepths(menu); // Recursively update children depths
    await this.updateSortOrders(menu.parent?.id);
    return this.menuRepository.save(menu);
  }

  async reorder(id: string, reorderMenuDto: ReorderMenuDto): Promise<Menu> {
    const menu = await this.findOne(id);
    menu.sortOrder = reorderMenuDto.newOrder;
    await this.updateSortOrders(menu.parent?.id);
    return this.menuRepository.save(menu);
  }

  private async updateSortOrders(parentId: string | undefined) {
    const parent = parentId ? await this.findOne(parentId) : undefined;
    let siblings: Menu[] = [];
    if (parent) {
      siblings = await this.menuRepository.findDescendants(parent, {
        depth: 1,
      });
    } else {
      siblings = await this.menuRepository.findRoots();
    }
    siblings.sort((a, b) => a.sortOrder - b.sortOrder);
    siblings.forEach((s, index) => (s.sortOrder = index));
    await this.menuRepository.save(siblings);
  }

  private async updateDepths(menu: Menu) {
    if (menu.children) {
      for (const child of menu.children) {
        child.depth = menu.depth + 1;
        await this.updateDepths(child);
      }
      await this.menuRepository.save(menu.children);
    }
  }
}
