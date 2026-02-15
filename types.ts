
export enum UserRole {
  ADMIN = 'ADMIN',
  SUB_ADMIN = 'SUB_ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
  VISITOR = 'VISITOR'
}

export interface User {
  id: string;
  name: string;
  nameBn?: string; // New: Bengali Name
  email: string;
  password?: string;
  role: UserRole;
  avatar?: string;
  class?: string;
  roll?: string; // New: Roll Number
  section?: string;
  subject?: string;
  designation?: string;
  qualification?: string;
  grade?: string;
  mobile?: string;
  whatsapp?: string; // New: WhatsApp Number
  date?: string;
  birthCertNo?: string;
  fatherName?: string;
  motherName?: string;
  fatherNid?: string;
  motherNid?: string;
  guardianName?: string;
  guardianMobile?: string;
  birthDate?: string;
  gender?: string;
  religion?: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  category: 'Document' | 'Result' | 'Media';
  type: 'Logo' | 'SampleForm' | 'Testimonial' | 'SchoolResult' | 'BoardResult' | 'Photo' | 'Tour';
  fileUrl: string;
  description?: string;
  price?: number;
  date: string;
}

export interface ClassRoom {
  id: string;
  name: string;
  code: string;
}

export interface Section {
  id: string;
  name: string;
  classId: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  classId: string;
  teacherId?: string;
}

export interface SchoolSettings {
  name: string;
  eiin: string;
  phone: string;
  email: string;
  address: string;
  logo: string;
  heroSlider: string[]; 
  heroTitle: string;
  aboutUs: string;
  defaultPassword?: string;
  paymentNumber: string;
  facebook?: string; // Added social links
  youtube?: string;
  twitter?: string;
}

export interface AdmissionApplication {
  id: string;
  studentNameBn: string;
  studentNameEn: string;
  birthCertNo: string;
  birthDate: string;
  bloodGroup: string;
  gender: string;
  religion: string;
  village: string;
  postOffice: string;
  postCode: string;
  wardNo: string;
  union: string;
  mouzaNo: string;
  upazila: string;
  district: string;
  fatherName: string;
  motherName: string;
  parentMobile: string;
  guardianName: string;
  guardianMobile: string;
  prevSchoolName: string;
  prevSchoolThana: string;
  prevSchoolDistrict: string;
  prevSchoolRoll: string;
  version: 'বাংলা' | 'ইংরেজি';
  shift: 'দিবা' | 'সকাল';
  appliedClass: string;
  files: {
    birthCert?: string;
    fatherNid?: string;
    motherNid?: string;
    photo?: string;
    testimonial?: string;
  };
  paymentMethod: 'Mobile' | 'Cash';
  transactionId?: string;
  status: 'Pending' | 'Paid';
  date: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  category: 'General' | 'Exam' | 'Holiday' | 'Event';
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  status: 'Present' | 'Absent' | 'Late';
}

export interface StudentResult {
  id: string;
  studentId: string;
  subject: string;
  marks: number;
  grade: string;
  exam: string;
}

export interface RoutineItem {
  id: string;
  day: string;
  time: string;
  subject: string;
  teacher: string;
  class: string;
}

export interface FeeCategory {
  id: string;
  name: string;
}

export interface FeeStructure {
  id: string;
  categoryId: string;
  classId: string;
  amount: number;
}

export interface FeePayment {
  id: string;
  receiptId: string;
  studentId: string;
  studentName: string;
  categoryId: string;
  amount: number;
  date: string;
  paymentMethod: 'Cash' | 'Mobile';
  transactionId?: string;
  provider?: string;
}
