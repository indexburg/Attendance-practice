import { Module } from '@nestjs/common';
import { ClassesController } from './classes.controller';
import { ClassService } from './classes.service';

@Module({
  controllers: [ClassesController],
  providers: [ClassService],
})
export class ClasseseModule {}
