import { db } from '../../drizzlee/drizzle.provider';
import { attendance, AttendanceStatus } from '../../schema';
import { eq, and, or } from 'drizzle-orm';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AttendanceService {
  async findAll() {
    // Get all attendance records from DB
    return await db.select().from(attendance);
  }

  async markAttendance(studentId: number, classId: number, status: AttendanceStatus) {
    // Update or insert attendance record
    const existing = await db
      .select()
      .from(attendance)
      .where(and(eq(attendance.studentId, studentId), eq(attendance.classId, classId)))
      .limit(1);

    if (existing.length > 0) {
      // Update existing record
      return await db
        .update(attendance)
        .set({ status })
        .where(and(eq(attendance.studentId, studentId), eq(attendance.classId, classId)))
        .returning();
    } else {
      // Insert new record
      return await db.insert(attendance).values({ studentId, classId, status }).returning();
    }
  }

  async isAttendanceTakenForClass(classId: number): Promise<boolean> {
    // Check if any student has attendance marked (not PENDING) for this class
    const records = await db
      .select()
      .from(attendance)
      .where(
        and(
          eq(attendance.classId, classId),
          or(eq(attendance.status, 'PRESENT'), eq(attendance.status, 'ABSENT'))
        )
      )
      .limit(1);
    
    return records.length > 0;
  }

  async getAttendanceForClass(classId: number) {
    // Get all attendance records for a specific class
    return await db
      .select()
      .from(attendance)
      .where(eq(attendance.classId, classId));
  }
}
