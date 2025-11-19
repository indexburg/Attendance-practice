import { Controller, Post, Body, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ClassService } from './classes.service';

@Controller('classes')
export class ClassesController {
  constructor(private readonly service: ClassService) {}

  @Post()
  async create(@Body() body: { title: string; datetime: string }) {
    const dateObject = new Date(body.datetime);
    return await this.service.createClasses(body.title, dateObject);
  }

  @Get()
  async all() {
    return await this.service.findAll();
  }

  @Get(':id/students')
  async getStudentsForClass(@Param('id', ParseIntPipe) id: number) {
    return await this.service.getStudentsForClass(id);
  }
}
