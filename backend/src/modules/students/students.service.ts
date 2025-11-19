import { db } from '../../drizzlee/drizzle.provider';
import { students, classes, attendance } from '../../schema';
import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentService {
  async findAll() {
    // Get all students from DB
    return await db.select().from(students);
  }

  async createStudent(name: string, email: string) {
    // Add student, returns the inserted row
    const [newStudent] = await db.insert(students).values({ name, email }).returning();
    
    // Automatically link this student to ALL existing classes
    const allClasses = await db.select().from(classes);
    
    if (allClasses.length > 0) {
      // Create attendance records for all classes with PENDING status
      const attendanceRecords = allClasses.map((cls) => ({
        studentId: newStudent.id,
        classId: cls.id,
        status: 'PENDING' as const,
      }));
      
      await db.insert(attendance).values(attendanceRecords);
    }
    
    return newStudent;
  }
}
