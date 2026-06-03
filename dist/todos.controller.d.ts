import { TodosService } from './todos.service';
import { CreateTodoDto } from './todos/dto/create-todo.dto';
import { UpdateTodoDto } from './todos/dto/update-todo.dto';
import { QueryTodoDto } from './todos/dto/query-todo.dto';
export declare class TodosController {
    private readonly todosService;
    constructor(todosService: TodosService);
    create(createTodoDto: CreateTodoDto): Promise<import("./todos/entities/todo.entity").Todo>;
    findAll(query: QueryTodoDto): Promise<{
        data: import("./todos/entities/todo.entity").Todo[];
        total: number;
    }>;
    getStats(): Promise<object>;
    findOne(id: number): Promise<import("./todos/entities/todo.entity").Todo>;
    update(id: number, updateTodoDto: UpdateTodoDto): Promise<import("./todos/entities/todo.entity").Todo>;
    toggleComplete(id: number): Promise<import("./todos/entities/todo.entity").Todo>;
    removeAllCompleted(): Promise<{
        message: string;
        count: number;
    }>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
