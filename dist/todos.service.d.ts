import { Repository } from 'typeorm';
import { Todo } from './todos/entities/todo.entity';
import { CreateTodoDto } from './todos/dto/create-todo.dto';
import { UpdateTodoDto } from './todos/dto/update-todo.dto';
import { QueryTodoDto } from './todos/dto/query-todo.dto';
export declare class TodosService {
    private readonly todoRepository;
    constructor(todoRepository: Repository<Todo>);
    create(createTodoDto: CreateTodoDto): Promise<Todo>;
    findAll(query: QueryTodoDto): Promise<{
        data: Todo[];
        total: number;
    }>;
    findOne(id: number): Promise<Todo>;
    update(id: number, updateTodoDto: UpdateTodoDto): Promise<Todo>;
    toggleComplete(id: number): Promise<Todo>;
    remove(id: number): Promise<{
        message: string;
    }>;
    removeAllCompleted(): Promise<{
        message: string;
        count: number;
    }>;
    getStats(): Promise<object>;
}
