export declare enum TodoStatus {
    PENDING = "pending",
    IN_PROGRESS = "in_progress",
    COMPLETED = "completed"
}
export declare enum TodoPriority {
    LOW = "low",
    MEDIUM = "medium",
    HIGH = "high"
}
export declare class Todo {
    id: number;
    title: string;
    description: string;
    status: TodoStatus;
    priority: TodoPriority;
    completed: boolean;
    dueDate: Date;
    createdAt: Date;
    updatedAt: Date;
}
