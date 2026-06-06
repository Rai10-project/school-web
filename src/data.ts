import { Teacher, Notice, ExamResult, FaqItem, GalleryItem } from "./types";

export const SCHOOL_INFO = {
  fullName: "Chinguria Nurul Islam Howlader Secondary School",
  shortName: "Chinguria N.I.H Secondary School",
  established: 1979,
  location: "Chinguria Bazar point, Chinguria Vitabaria, Bhandaria, Pirojpur",
  principal: "Omar Faruk",
  principalMessage: "Welcome to Chinguria N.I.H Secondary School. Since 1979, our mission has been to provide modern, value-based education that equips our students to create a brighter future. We combine rigorous academic programs with state-of-the-art facilities like our modern computer labs to nurture technology-fluent leaders of tomorrow. Explore our programs, view academic achievements, and join our vibrant learning community.",
  logoUrl: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhtq0wroZ-7_Clg-zD4_A8cG2jXA_jjaZuyglon56fp1cp1FCW_iQzwpt6DFoN_ax3MuMBvoRWk087H4Hmok8KIPF5ACHdKmD8cdogJXvL25GfJ-p55goctHjxAvA_1Byho3FAv_YPKwbSOV0LwIn1EafVLEOf3FZsUHqYUOv4SO4VNkTLajEwmx9-wk600-h700/logo.png",
  schoolImageUrl: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgbPQUyXtXxTdw6e-Euy42rEWIjAMNi5__aN01aZeQlvrRl30pNEgBDPDtk_LeCZbKwnycUydsqpJC5eqLDIFDaYgfB9d_BbB1PdPzrYzemL97KtojPWbrY_LbzYdYR1MjOGRS3K4c_eco1Xfueh-5096e4eo-zz7T5fQn2kMOsnyaCTAHWKJpTxU0880/s1600/collage.jpg",
  facebookUrl: "https://www.facebook.com/profile.php?id=61551842278542",
  stats: {
    students: "300+",
    teachers: 11,
    staff: 1,
    labs: 1,
    successRate: "98.5%"
  },
  mission: "To provide quality, modern, and value-based secondary education that builds strong foundations in science, business, arts, and digital competencies.",
  vision: "Creating the future by grooming compassionate, skilled, and technology-fluent citizens."
};

export const TEACHERS_DATA: Teacher[] = [
  {
    id: "1",
    name: "Omar Faruk",
    role: "Headmaster & Principal",
    qualification: "M.A, B.Ed (National University)",
    subjects: ["English Language", "Administration"],
    image: "", // Empty to trigger premium placeholder
    isFeatured: true
  },
  {
    id: "2",
    name: "Md. Rafiqul Islam Howlader",
    role: "Assistant Headmaster",
    qualification: "M.Sc in Mathematics, B.Ed",
    subjects: ["Mathematics", "Higher Math"],
    image: "",
    isFeatured: true
  },
  {
    id: "3",
    name: "Sultana Razia",
    role: "Senior Teacher (Arts)",
    qualification: "M.A in Bengali Literature",
    subjects: ["Bengali Literature", "Bangladesh & Global Studies"],
    image: "",
    isFeatured: true
  },
  {
    id: "4",
    name: "Abul Kalam Azad",
    role: "Assistant Teacher (Science)",
    qualification: "B.Sc (Hons) in Physics, M.Sc",
    subjects: ["General Science", "Physics", "Chemistry"],
    image: "",
    isFeatured: true
  },
  {
    id: "5",
    name: "Tariqul Islam",
    role: "ICT Representative & Lab Instructor",
    qualification: "B.Sc in Computer Science (CSE)",
    subjects: ["Information & Communication Tech (ICT)"],
    image: "",
    isFeatured: true
  },
  {
    id: "6",
    name: "Kamrun Nahar",
    role: "Assistant Teacher (Commerce)",
    qualification: "M.Com in Finance",
    subjects: ["Accounting", "Finance & Banking", "Business Ent."],
    image: "",
    isFeatured: false
  },
  {
    id: "7",
    name: "Md. Shajahan Ali",
    role: "Assistant Teacher (General)",
    qualification: "B.A, B.Ed",
    subjects: ["English Literature", "History"],
    image: "",
    isFeatured: false
  },
  {
    id: "8",
    name: "Nasrin Sultana",
    role: "Assistant Teacher (Junior Classes)",
    qualification: "MSS in Sociology",
    subjects: ["General Science", "Geography"],
    image: "",
    isFeatured: false
  },
  {
    id: "9",
    name: "Maulana Abdur Rahman",
    role: "Senior Religious Teacher",
    qualification: "Kamil (Madrasah Board), B.A",
    subjects: ["Religion & Moral Education (Islam)", "Arabic"],
    image: "",
    isFeatured: false
  },
  {
    id: "10",
    name: "Pradip Kumar Biswas",
    role: "Assistant Teacher (Hindu Religion)",
    qualification: "B.A (Hons) in Sanskrit",
    subjects: ["Religion & Moral Education (Hindu)", "Sanskrit"],
    image: "",
    isFeatured: false
  },
  {
    id: "11",
    name: "Md. Jamil Hossain",
    role: "Physical Education & Sports Instructor",
    qualification: "B.P.Ed (Bachelor of Physical Education)",
    subjects: ["Physical Education", "Health & Sports", "Arts & Crafts"],
    image: "",
    isFeatured: false
  }
];

export const NOTICES_DATA: Notice[] = [
  {
    id: "N001",
    title: "Admission Open for Academic Session 2026 (Classes 6 to 9)",
    publishDate: "2026-06-01",
    category: "Admission",
    isPinned: true,
    content: "Applications are invited from eligible candidates seeking admission into Classes 6 through 9 for the academic year 2026. Online registration starts on June 15 and will continue until August 15, 2026. Hardcopy forms can be collected directly from the administrative office on working days (9:00 AM to 2:00 PM). Parents are requested to bring previous academic transcripts and two passport-sized color photos."
  },
  {
    id: "N002",
    title: "SSC Final Exam Result 2026 and Grade Sheets Collection",
    publishDate: "2026-05-28",
    category: "Exam",
    isPinned: true,
    content: "All candidates who appeared for the SSC Examination 2026 from Chinguria N.I.H Secondary School are hereby notified that the provisional mark sheets/transcripts are now available. Students can check their results in our online portal using Roll and Registration number, or retrieve official physical copies from the office during office hours after clearance of outstanding dues."
  },
  {
    id: "N003",
    title: "Summer Vacation Schedule & School Closure Notice",
    publishDate: "2026-06-05",
    category: "Academic",
    isPinned: false,
    content: "The academy will remain closed for the annual summer vacation and Eid holidays from June 10, 2026, till June 25, 2026. Regular academic operations, examinations, and administrative support will resume starting June 26, 2026, with the standard summer time-table (7:30 AM to 1:30 PM)."
  },
  {
    id: "N004",
    title: "Installation de Computer Lab 2.0 & Digital Classrooms Upgrade",
    publishDate: "2026-05-15",
    category: "General",
    isPinned: false,
    content: "We are thrilled to announce that under the supervision of Tariqul Islam (ICT Dept) and supported by our alumni association, the Computer Lab has been upgraded with 15 brand new, high-specification digital workstations, high-speed secondary broadband connections, and interactive digital projector boards for collaborative visual learning."
  }
];

export const MOCK_RESULTS: ExamResult[] = [
  {
    rollNo: "125432",
    regNo: "1814987654",
    studentName: "Tahsan Howlader",
    examType: "SSC",
    year: 2026,
    department: "Science",
    gpa: 5.00,
    grade: "A+",
    subjectsResult: [
      { name: "Bangla", grade: "A+" },
      { name: "English", grade: "A+" },
      { name: "General Mathematics", grade: "A+" },
      { name: "Physics", grade: "A+" },
      { name: "Chemistry", grade: "A+" },
      { name: "Biology", grade: "A+" },
      { name: "ICT", grade: "A+" },
      { name: "Religion & Moral Ed.", grade: "A+" }
    ]
  },
  {
    rollNo: "125433",
    regNo: "1814987655",
    studentName: "Farjana Yeasmin",
    examType: "SSC",
    year: 2026,
    department: "Science",
    gpa: 4.88,
    grade: "A",
    subjectsResult: [
      { name: "Bangla", grade: "A+" },
      { name: "English", grade: "A" },
      { name: "General Mathematics", grade: "A+" },
      { name: "Physics", grade: "A+" },
      { name: "Chemistry", grade: "A" },
      { name: "Biology", grade: "A+" },
      { name: "ICT", grade: "A+" },
      { name: "Religion & Moral Ed.", grade: "A+" }
    ]
  },
  {
    rollNo: "125540",
    regNo: "1814987702",
    studentName: "Fahim Ahmed Chowdhury",
    examType: "SSC",
    year: 2026,
    department: "Commerce",
    gpa: 4.75,
    grade: "A",
    subjectsResult: [
      { name: "Bangla", grade: "A" },
      { name: "English", grade: "A+" },
      { name: "General Mathematics", grade: "A" },
      { name: "Accounting", grade: "A+" },
      { name: "Finance & Banking", grade: "A+" },
      { name: "Business Ent.", grade: "A" },
      { name: "ICT", grade: "A+" },
      { name: "Religion & Moral Ed.", grade: "A+" }
    ]
  },
  {
    rollNo: "125601",
    regNo: "1814987810",
    studentName: "Sohanur Rahman",
    examType: "SSC",
    year: 2026,
    department: "Arts",
    gpa: 4.50,
    grade: "A",
    subjectsResult: [
      { name: "Bangla", grade: "A+" },
      { name: "English", grade: "A-" },
      { name: "General Mathematics", grade: "B" },
      { name: "History", grade: "A+" },
      { name: "Geography", grade: "A+" },
      { name: "Civics & Citizenship", grade: "A" },
      { name: "ICT", grade: "A" },
      { name: "Religion & Moral Ed.", grade: "A+" }
    ]
  },
  {
    rollNo: "802410",
    regNo: "1914981102",
    studentName: "Kazi Nabila Khatun",
    examType: "JSC",
    year: 2025,
    department: "None",
    gpa: 5.00,
    grade: "A+",
    subjectsResult: [
      { name: "Bangla", grade: "A+" },
      { name: "English", grade: "A+" },
      { name: "Mathematics", grade: "A+" },
      { name: "General Science", grade: "A+" },
      { name: "ICT", grade: "A+" },
      { name: "Religion & Moral Ed.", grade: "A+" },
      { name: "Arts & Crafts", grade: "A+" }
    ]
  }
];

export const FAQS_DATA: FaqItem[] = [
  {
    question: "What are the school hours for morning and noon shifts?",
    answer: "Chinguria N.I.H Secondary School operations are conducted in a unified efficient shift. Regular school hours are from 9:00 AM to 2:30 PM (Saturday through Thursday). During the holy month of Ramadan or special summer seasons, timings are adjusted and updated on our virtual Notice Board."
  },
  {
    question: "How can parents check school exam results and transcripts?",
    answer: "Our online results portal lets students and guardians check JSC & SSC mock/term results immediately using their Roll and Registration Numbers. For institutional terminal exams, progress report cards are handed over to parents directly during Parent-Teacher Conferences."
  },
  {
    question: "What are the pre-requisite facilities for computer science and technological education?",
    answer: "We offer an advanced computer lab equipped with high-speed secondary broadband connections and multiple computing terminals managed by specialized instructors. It is used weekly by Classes 6 through 10 as mandated by national curriculum core objectives."
  },
  {
    question: "Does the school provide extracurricular activities and physical training?",
    answer: "Yes. Guided by our Physical Education instructor, the school organizes annual sports tournaments, debates, cultural representations, and national anniversary commemorations. We maintain a friendly competitive history across sub-district level competitions."
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "G1",
    title: "Interactive Computer Lab",
    description: "Equipped computer stations with internet access allowing digital literacy studies.",
    type: "facility",
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "G2",
    title: "School Campus Front Elevation",
    description: "The primary high academic architecture in Bhandaria, Pirojpur.",
    type: "facility",
    imageUrl: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "G3",
    title: "Annual Prize Giving Ceremony",
    description: "Excellent academic performers receiving accolades from the board.",
    type: "event",
    imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "G4",
    title: "Modern Classrooms",
    description: "Clean, optimal desks facilitating academic concentration.",
    type: "academic",
    imageUrl: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600"
  }
];
