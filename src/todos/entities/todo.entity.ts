import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
  } from 'typeorm';
  
  export enum TodoStatus {
    PENDING = 'pending',
    IN_PROGRESS = 'in_progress',
    COMPLETED = 'completed',
  }
  
  export enum TodoPriority {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high',
  }
  
  @Entity('todos')
  export class Todo {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column({ type: 'varchar', length: 255 })
    title: string;
  
    @Column({ type: 'text', nullable: true })
    description: string;
  
    @Column({
      type: 'enum',
      enum: TodoStatus,
      default: TodoStatus.PENDING,
    })
    status: TodoStatus;
  
    @Column({
      type: 'enum',
      enum: TodoPriority,
      default: TodoPriority.MEDIUM,
    })
    priority: TodoPriority;
  
    @Column({ type: 'boolean', default: false })
    completed: boolean;
  
    @Column({ type: 'date', nullable: true })
    dueDate: Date;
  
    @CreateDateColumn()
    createdAt: Date;
  
    @UpdateDateColumn()
    updatedAt: Date;
  }