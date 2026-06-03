import { IsEnum, IsOptional, IsString } from 'class-validator';
import { TodoPriority, TodoStatus } from '../entities/todo.entity';

export class QueryTodoDto {
  @IsEnum(TodoStatus)
  @IsOptional()
  status?: TodoStatus;

  @IsEnum(TodoPriority)
  @IsOptional()
  priority?: TodoPriority;

  @IsString()
  @IsOptional()
  search?: string;
}