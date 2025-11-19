import { db } from '../../drizzlee/drizzle.provider';
import { classes, students, attendance } from '../../schema';
import { eq } from 'drizzle-orm';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ClassService {
  async findAll() {
    // Get all classes from DB
    return await db.select().from(classes);
  }

  async createClasses(title: string, datetime: Date) {
    // Add class, returns the inserted row
    const [newClass] = await db.insert(classes).values({ title, datetime }).returning();
    
    // Automatically link ALL existing students to this new class
    const allStudents = await db.select().from(students);
    
    if (allStudents.length > 0) {
      // Create attendance records for all students with PENDING status
      const attendanceRecords = allStudents.map((student) => ({
        studentId: student.id,
        classId: newClass.id,
        status: 'PENDING' as const,
      }));
      
      await db.insert(attendance).values(attendanceRecords);
    }
    
    return newClass;
  }

  async getStudentsForClass(classId: number) {
    // Get all students linked to this class via attendance table
    const studentsForClass = await db
      .select({
        id: students.id,
        name: students.name,
        email: students.email,
      })
      .from(students)
      .innerJoin(attendance, eq(students.id, attendance.studentId))
      .where(eq(attendance.classId, classId));
    
    return studentsForClass;
  }
}
