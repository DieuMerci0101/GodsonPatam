import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    Query,
    ParseIntPipe,
    HttpCode,
    HttpStatus,
  } from '@nestjs/common';
  import { TodosService } from './todos.service';
  import { CreateTodoDto } from './todos/dto/create-todo.dto';
  import { UpdateTodoDto } from './todos/dto/update-todo.dto';
  import { QueryTodoDto } from './todos/dto/query-todo.dto';
  
  @Controller('todos')
  export class TodosController {
    constructor(private readonly todosService: TodosService) {}
  
    // POST /api/todos
    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() createTodoDto: CreateTodoDto) {
      return this.todosService.create(createTodoDto);
    }
  
    // GET /api/todos?status=pending&priority=high&search=titre
    @Get()
    findAll(@Query() query: QueryTodoDto) {
      return this.todosService.findAll(query);
    }
  
    // GET /api/todos/stats
    @Get('stats')
    getStats() {
      return this.todosService.getStats();
    }
  
    // GET /api/todos/:id
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
      return this.todosService.findOne(id);
    }
  
    // PATCH /api/todos/:id
    @Patch(':id')
    update(
      @Param('id', ParseIntPipe) id: number,
      @Body() updateTodoDto: UpdateTodoDto,
    ) {
      return this.todosService.update(id, updateTodoDto);
    }
  
    // PATCH /api/todos/:id/toggle
    @Patch(':id/toggle')
    toggleComplete(@Param('id', ParseIntPipe) id: number) {
      return this.todosService.toggleComplete(id);
    }
  
    // DELETE /api/todos/completed
    @Delete('completed')
    removeAllCompleted() {
      return this.todosService.removeAllCompleted();
    }
  
    // DELETE /api/todos/:id
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
      return this.todosService.remove(id);
    }
  }