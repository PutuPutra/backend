import { TreeRepository } from 'typeorm';
import { Menu } from './entities/menu.entity';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { MoveMenuDto } from './dto/move-menu.dto';
import { ReorderMenuDto } from './dto/reorder-menu.dto';
export declare class MenusService {
    private readonly menuRepository;
    constructor(menuRepository: TreeRepository<Menu>);
    findTrees(): Promise<Menu[]>;
    findOne(id: string): Promise<Menu>;
    create(createMenuDto: CreateMenuDto, parent?: Menu): Promise<Menu>;
    update(id: string, updateMenuDto: UpdateMenuDto): Promise<Menu>;
    remove(id: string): Promise<void>;
    move(id: string, moveMenuDto: MoveMenuDto): Promise<Menu>;
    reorder(id: string, reorderMenuDto: ReorderMenuDto): Promise<Menu>;
    private updateSortOrders;
    private updateDepths;
}
