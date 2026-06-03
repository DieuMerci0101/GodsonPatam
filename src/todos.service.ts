import {
    Injectable,
    NotFoundException,
  } from '@nestjs/common';
  import { InjectRepository } from '@nestjs/typeorm';
  import { Repository, Like } from 'typeorm'; 
  import { Todo } from './todos/entities/todo.entity';
  import { CreateTodoDto } from './todos/dto/create-todo.dto';
  import { UpdateTodoDto } from './todos/dto/update-todo.dto';
  import { QueryTodoDto } from './todos/dto/query-todo.dto';
  import { TodoStatus, TodoPriority } from './todos/entities/todo.entity';
  @Injectable()
  export class TodosService {
    constructor(
      @InjectRepository(Todo)
      private readonly todoRepository: Repository<Todo>,
    ) {}
  
    // CREATE
    async create(createTodoDto: CreateTodoDto): Promise<Todo> {
      const todo = this.todoRepository.create(createTodoDto);
      return await this.todoRepository.save(todo);
    }
  
    // READ ALL avec filtres
    async findAll(query: QueryTodoDto): Promise<{ data: Todo[]; total: number }> {
      const where: any = {};
  
      if (query.status) where.status = query.status;
      if (query.priority) where.priority = query.priority;
      if (query.search) where.title = Like(`%${query.search}%`);
  
      const [data, total] = await this.todoRepository.findAndCount({
        where,
        order: { createdAt: 'DESC' },
      });
  
      return { data, total };
    }
  
    // READ ONE
    async findOne(id: number): Promise<Todo> {
      const todo = await this.todoRepository.findOne({ where: { id } });
      if (!todo) {
        throw new NotFoundException(`Tâche avec l'ID ${id} introuvable`);
      }
      return todo;
    }
  
    // UPDATE
    async update(id: number, updateTodoDto: UpdateTodoDto): Promise<Todo> {
      const todo = await this.findOne(id);
      Object.assign(todo, updateTodoDto);
      return await this.todoRepository.save(todo);
    }
  
    // TOGGLE completed
    async toggleComplete(id: number): Promise<Todo> {
      const todo = await this.findOne(id);
      todo.completed = !todo.completed;
      todo.status = todo.completed
        ? TodoStatus.COMPLETED
        : TodoStatus.PENDING;
      return await this.todoRepository.save(todo);
    }
  
    // DELETE ONE
    async remove(id: number): Promise<{ message: string }> {
      const todo = await this.findOne(id);
      await this.todoRepository.remove(todo);
      return { message: `Tâche #${id} supprimée avec succès` };
    }
  
    // DELETE ALL COMPLETED
    async removeAllCompleted(): Promise<{ message: string; count: number }> {
      const result = await this.todoRepository.delete({ completed: true });
      return {
        message: 'Tâches complétées supprimées',
        count: result.affected || 0,
      };
    }
  
    // STATS
    async getStats(): Promise<object> {
      const total = await this.todoRepository.count();
      const completed = await this.todoRepository.count({ where: { completed: true } });
      const pending = await this.todoRepository.count({ where: { status: TodoStatus.PENDING } });
      const inProgress = await this.todoRepository.count({ where: { status: TodoStatus.IN_PROGRESS } });
  
      return {
        total,
        completed,
        pending,
        inProgress,
        completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
      };
    }
  }
  
  // Import manquant à ajouter en haut du fichier
