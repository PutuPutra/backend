"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MenusService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const menu_entity_1 = require("./entities/menu.entity");
let MenusService = class MenusService {
    menuRepository;
    constructor(menuRepository) {
        this.menuRepository = menuRepository;
    }
    async findTrees() {
        return this.menuRepository.findTrees();
    }
    async findOne(id) {
        const menu = await this.menuRepository.findOneBy({ id });
        if (!menu)
            throw new Error('Menu not found');
        return menu;
    }
    async create(createMenuDto, parent) {
        const menu = this.menuRepository.create({
            name: createMenuDto.name,
            systemCode: createMenuDto.systemCode,
            parentData: createMenuDto.parentData,
        });
        if (parent || createMenuDto.parentId) {
            const effectiveParent = parent || (await this.findOne(createMenuDto.parentId));
            menu.parent = effectiveParent;
            menu.depth = effectiveParent.depth + 1;
        }
        else {
            menu.depth = 0;
        }
        menu.sortOrder = 0;
        const savedMenu = await this.menuRepository.save(menu);
        if (createMenuDto.children && createMenuDto.children.length > 0) {
            for (const childDto of createMenuDto.children) {
                await this.create(childDto, savedMenu);
            }
        }
        await this.updateSortOrders(menu.parent?.id);
        return savedMenu;
    }
    async update(id, updateMenuDto) {
        const menu = await this.findOne(id);
        Object.assign(menu, updateMenuDto);
        return this.menuRepository.save(menu);
    }
    async remove(id) {
        const menu = await this.findOne(id);
        await this.menuRepository.remove(menu);
    }
    async move(id, moveMenuDto) {
        const menu = await this.findOne(id);
        const newParent = await this.findOne(moveMenuDto.newParentId);
        menu.parent = newParent;
        menu.depth = newParent.depth + 1;
        await this.updateDepths(menu);
        await this.updateSortOrders(menu.parent?.id);
        return this.menuRepository.save(menu);
    }
    async reorder(id, reorderMenuDto) {
        const menu = await this.findOne(id);
        menu.sortOrder = reorderMenuDto.newOrder;
        await this.updateSortOrders(menu.parent?.id);
        return this.menuRepository.save(menu);
    }
    async updateSortOrders(parentId) {
        const parent = parentId ? await this.findOne(parentId) : undefined;
        let siblings = [];
        if (parent) {
            siblings = await this.menuRepository.findDescendants(parent, {
                depth: 1,
            });
        }
        else {
            siblings = await this.menuRepository.findRoots();
        }
        siblings.sort((a, b) => a.sortOrder - b.sortOrder);
        siblings.forEach((s, index) => (s.sortOrder = index));
        await this.menuRepository.save(siblings);
    }
    async updateDepths(menu) {
        if (menu.children) {
            for (const child of menu.children) {
                child.depth = menu.depth + 1;
                await this.updateDepths(child);
            }
            await this.menuRepository.save(menu.children);
        }
    }
};
exports.MenusService = MenusService;
exports.MenusService = MenusService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(menu_entity_1.Menu)),
    __metadata("design:paramtypes", [typeorm_2.TreeRepository])
], MenusService);
//# sourceMappingURL=menus.service.js.map