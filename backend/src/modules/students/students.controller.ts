import { Controller, Post, Body, Get } from '@nestjs/common';
import { StudentService } from './students.service';

@Controller('students')
export class StudentController {
  constructor(private readonly service: StudentService) {}

  @Post()
  async create(@Body() body: { name: string; email:string; }) {
    return await this.service.createStudent(body.name, body.email);
  }

  @Get()
  async all() {
    return await this.service.findAll();
  }
}
