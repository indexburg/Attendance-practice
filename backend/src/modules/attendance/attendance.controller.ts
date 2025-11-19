import { Controller, Post, Body, Get, Param, ParseIntPipe } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import type { AttendanceStatus } from '../../schema';

@Controller('attendance')
export class AttendanceController {
  constructor(private readonly service: AttendanceService) {}

  @Post()
  async mark(@Body() body: { studentId: number; classId: number; status: AttendanceStatus } | Array<{ studentId: number; classId: number; status: AttendanceStatus }>) {
    // Handle both single and batch attendance updates
    if (Array.isArray(body)) {
      const results = await Promise.all(
        body.map((item) => this.service.markAttendance(item.studentId, item.classId, item.status))
      );
      return results.flat();
    } else {
      return await this.service.markAttendance(body.studentId, body.classId, body.status);
    }
  }

  @Get()
  async all() {
    return await this.service.findAll();
  }

  @Get('class/:classId/status')
  async checkAttendanceStatus(@Param('classId', ParseIntPipe) classId: number) {
    const isTaken = await this.service.isAttendanceTakenForClass(classId);
    return { isTaken };
  }

  @Get('class/:classId')
  async getAttendanceForClass(@Param('classId', ParseIntPipe) classId: number) {
    return await this.service.getAttendanceForClass(classId);
  }
}
