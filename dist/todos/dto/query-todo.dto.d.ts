import { TodoPriority, TodoStatus } from '../entities/todo.entity';
export declare class QueryTodoDto {
    status?: TodoStatus;
    priority?: TodoPriority;
    search?: string;
}
