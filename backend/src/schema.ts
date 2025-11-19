// backend/src/schema.ts

import { pgTable, serial, text, timestamp, integer, pgEnum } from 'drizzle-orm/pg-core';

// Status enum for attendance
export const attendanceStatus = pgEnum('attendance_status', ['PRESENT', 'ABSENT', 'PENDING']);
export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'PENDING';
// Students table
export const students = pgTable('students', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
});

// Classes table
export const classes = pgTable('classes', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  datetime: timestamp('datetime').notNull(),
});

// Attendance table
export const attendance = pgTable('attendance', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id').references(() => students.id),
  classId: integer('class_id').references(() => classes.id),
  status: attendanceStatus('status').default('PENDING').notNull(),
});
