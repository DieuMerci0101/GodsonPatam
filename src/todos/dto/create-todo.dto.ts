import {
    IsString,
    IsNotEmpty,
    IsOptional,
    IsEnum,
    IsDateString,
    MaxLength,
  } from 'class-validator';
  import { TodoPriority, TodoStatus } from '../entities/todo.entity';
  
  export class CreateTodoDto {
    @IsString()
    @IsNotEmpty({ message: 'Le titre est obligatoire' })
    @MaxLength(255, { message: 'Le titre ne peut pas dépasser 255 caractères' })
    title: string;
  
    @IsString()
    @IsOptional()
    description?: string;
  
    @IsEnum(TodoStatus, { message: 'Statut invalide: pending, in_progress, completed' })
    @IsOptional()
    status?: TodoStatus;
  
    @IsEnum(TodoPriority, { message: 'Priorité invalide: low, medium, high' })
    @IsOptional()
    priority?: TodoPriority;
  
    @IsDateString({}, { message: 'Format de date invalide (YYYY-MM-DD)' })
    @IsOptional()
    dueDate?: string;
  }