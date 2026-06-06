export interface Teacher {
  id: string;
  name: string;
  role: string;
  qualification: string;
  subjects: string[];
  image: string; // URL or placeholder color
  isFeatured?: boolean;
}

export interface Notice {
  id: string;
  title: string;
  publishDate: string;
  category: "Academic" | "Admission" | "Exam" | "General";
  pdfUrl?: string;
  content: string;
  isPinned?: boolean;
}

export interface ExamResult {
  rollNo: string;
  regNo: string;
  studentName: string;
  examType: "SSC" | "JSC";
  year: number;
  department?: "Science" | "Commerce" | "Arts" | "None";
  gpa: number;
  grade: string;
  subjectsResult: {
    name: string;
    grade: string;
    marks?: string;
  }[];
}

export interface FacultyStats {
  studentsCount: number;
  teachersCount: number;
  staffCount: number;
  establishedYear: number;
  classesRange: string;
}

export interface AdmissionForm {
  studentName: string;
  fatherName: string;
  motherName: string;
  mobileNumber: string;
  selectedClass: "Class 6" | "Class 7" | "Class 8" | "Class 9" | "Class 10";
  department?: "Science" | "Commerce" | "Arts" | "General";
  birthDate: string;
  bengaliMedium: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  type: "academic" | "event" | "facility";
  imageUrl: string;
}
