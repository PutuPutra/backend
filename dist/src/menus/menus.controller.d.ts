import { MenusService } from './menus.service';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { MoveMenuDto } from './dto/move-menu.dto';
import { ReorderMenuDto } from './dto/reorder-menu.dto';
export declare class MenusController {
    private readonly menusService;
    constructor(menusService: MenusService);
    findAll(): Promise<import("./entities/menu.entity").Menu[]>;
    findOne(id: string): Promise<import("./entities/menu.entity").Menu>;
    create(createMenuDto: CreateMenuDto): Promise<import("./entities/menu.entity").Menu>;
    update(id: string, updateMenuDto: UpdateMenuDto): Promise<import("./entities/menu.entity").Menu>;
    remove(id: string): Promise<void>;
    move(id: string, moveMenuDto: MoveMenuDto): Promise<import("./entities/menu.entity").Menu>;
    reorder(id: string, reorderMenuDto: ReorderMenuDto): Promise<import("./entities/menu.entity").Menu>;
}
