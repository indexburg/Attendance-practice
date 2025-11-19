import { Module } from '@nestjs/common';
 import { ClasseseModule } from './modules/classes/classes.module';
 import { StudentModule} from './modules/students/students.module';
 import { AttendanceModule } from './modules/attendance/attendance.module';

@Module({
  imports: [
  ClasseseModule,
  StudentModule,
  AttendanceModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

