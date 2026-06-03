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
exports.TodosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const todo_entity_1 = require("./todos/entities/todo.entity");
const todo_entity_2 = require("./todos/entities/todo.entity");
let TodosService = class TodosService {
    todoRepository;
    constructor(todoRepository) {
        this.todoRepository = todoRepository;
    }
    async create(createTodoDto) {
        const todo = this.todoRepository.create(createTodoDto);
        return await this.todoRepository.save(todo);
    }
    async findAll(query) {
        const where = {};
        if (query.status)
            where.status = query.status;
        if (query.priority)
            where.priority = query.priority;
        if (query.search)
            where.title = (0, typeorm_2.Like)(`%${query.search}%`);
        const [data, total] = await this.todoRepository.findAndCount({
            where,
            order: { createdAt: 'DESC' },
        });
        return { data, total };
    }
    async findOne(id) {
        const todo = await this.todoRepository.findOne({ where: { id } });
        if (!todo) {
            throw new common_1.NotFoundException(`Tâche avec l'ID ${id} introuvable`);
        }
        return todo;
    }
    async update(id, updateTodoDto) {
        const todo = await this.findOne(id);
        Object.assign(todo, updateTodoDto);
        return await this.todoRepository.save(todo);
    }
    async toggleComplete(id) {
        const todo = await this.findOne(id);
        todo.completed = !todo.completed;
        todo.status = todo.completed
            ? todo_entity_2.TodoStatus.COMPLETED
            : todo_entity_2.TodoStatus.PENDING;
        return await this.todoRepository.save(todo);
    }
    async remove(id) {
        const todo = await this.findOne(id);
        await this.todoRepository.remove(todo);
        return { message: `Tâche #${id} supprimée avec succès` };
    }
    async removeAllCompleted() {
        const result = await this.todoRepository.delete({ completed: true });
        return {
            message: 'Tâches complétées supprimées',
            count: result.affected || 0,
        };
    }
    async getStats() {
        const total = await this.todoRepository.count();
        const completed = await this.todoRepository.count({ where: { completed: true } });
        const pending = await this.todoRepository.count({ where: { status: todo_entity_2.TodoStatus.PENDING } });
        const inProgress = await this.todoRepository.count({ where: { status: todo_entity_2.TodoStatus.IN_PROGRESS } });
        return {
            total,
            completed,
            pending,
            inProgress,
            completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
        };
    }
};
exports.TodosService = TodosService;
exports.TodosService = TodosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(todo_entity_1.Todo)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], TodosService);
//# sourceMappingURL=todos.service.js.map