import { TodoPriority, TodoStatus } from '../entities/todo.entity';
export declare class CreateTodoDto {
    title: string;
    description?: string;
    status?: TodoStatus;
    priority?: TodoPriority;
    dueDate?: string;
}
