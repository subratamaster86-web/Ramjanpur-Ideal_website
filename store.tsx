
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, Notice, AttendanceRecord, StudentResult, RoutineItem, SchoolSettings, AdmissionApplication, ClassRoom, Section, Subject, FeeCategory, FeeStructure, FeePayment, DownloadItem } from './types';
import { db } from './firebase'; 
import { collection, onSnapshot, doc, setDoc, updateDoc, deleteDoc, query, orderBy } from 'firebase/firestore';

interface AppState {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  schoolSettings: SchoolSettings;
  updateSchoolSettings: (settings: Partial<SchoolSettings>) => void;
  notices: Notice[];
  setNotices: React.Dispatch<React.SetStateAction<Notice[]>>;
  allUsers: User[];
  setAllUsers: React.Dispatch<React.SetStateAction<User[]>>;
  attendance: AttendanceRecord[];
  results: StudentResult[];
  routine: RoutineItem[];
  applications: AdmissionApplication[];
  downloads: DownloadItem[];
  
  feeCategories: FeeCategory[];
  feeStructures: FeeStructure[];
  feePayments: FeePayment[];
  
  classes: ClassRoom[];
  sections: Section[];
  subjects: Subject[];
  
  addClass: (cls: ClassRoom) => void;
  updateClass: (cls: ClassRoom) => void;
  deleteClass: (id: string) => void;
  
  addSection: (sec: Section) => void;
  updateSection: (sec: Section) => void;
  deleteSection: (id: string) => void;
  
  addSubject: (sub: Subject) => void;
  updateSubject: (sub: Subject) => void;
  deleteSubject: (id: string) => void;

  addFeeCategory: (cat: FeeCategory) => void;
  updateFeeCategory: (cat: FeeCategory) => void;
  deleteFeeCategory: (id: string) => void;
  addFeeStructure: (fs: FeeStructure) => void;
  updateFeeStructure: (fs: FeeStructure) => void;
  deleteFeeStructure: (id: string) => void;
  addFeePayment: (payment: FeePayment) => void;
  updateFeePayment: (payment: FeePayment) => void;
  deleteFeePayment: (id: string) => void;

  addResult: (result: StudentResult) => void;
  updateResult: (result: StudentResult) => void;
  deleteResult: (id: string) => void;

  addRoutineItem: (item: RoutineItem) => void;
  updateRoutineItem: (item: RoutineItem) => void;
  deleteRoutineItem: (id: string) => void;

  addNotice: (notice: Notice) => void;
  updateAttendance: (record: AttendanceRecord) => void;
  deleteAttendance: (id: string) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: string) => void;
  addUser: (user: User) => void;
  addApplication: (app: AdmissionApplication) => void;
  deleteApplication: (id: string) => void; 
  updateApplication: (app: AdmissionApplication) => void;

  addDownload: (item: DownloadItem) => void;
  updateDownload: (item: DownloadItem) => void;
  deleteDownload: (id: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  const defaultSettings: SchoolSettings = {
    name: 'রমজানপুর আইডিয়াল টেকনিক্যাল একাডেমি',
    eiin: '110688',
    phone: '+8801719-489192',
    email: 'ramjanpurschool110688@gmail.com',
    address: 'রমজানপুর হাট, কালকিনি, মাদারীপুর, বাংলাদেশ',
    logo: '', 
    heroSlider: [],
    heroTitle: 'কারিগরি শিক্ষায় উজ্জ্বল ভবিষ্যতের সূচনা',
    aboutUs: 'আমাদের কথা: রমজানপুর আইডিয়াল টেকনিক্যাল একাডেমি একটি আদর্শ কারিগরি শিক্ষা প্রতিষ্ঠান। দক্ষ জনশক্তি গড়ার প্রত্যয়ে আমরা নিরলসভাবে কাজ করে যাচ্ছি। আমাদের এখানে অভিজ্ঞ শিক্ষক মন্ডলী দ্বারা আধুনিক পদ্ধতিতে কারিগরি শিক্ষা প্রদান করা হয়।',
    defaultPassword: '2017',
    paymentNumber: '০১৭৫১৭৫৬০৯২',
    facebook: 'https://www.facebook.com/share/1DiUNSWYSe/',
    youtube: 'https://www.youtube.com/channel/UCN9kzq-mnqocfRGs6OUBbcQ',
    twitter: 'https://twitter.com'
  };

  const [schoolSettings, setSchoolSettings] = useState<SchoolSettings>(defaultSettings);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([{
    id: 'admin-1',
    name: 'সুবালা (অ্যাডমিন)',
    nameBn: 'সুবালা',
    email: 'subala',
    password: '2017',
    role: UserRole.ADMIN,
    mobile: '01751756092'
  }]);

  const [downloads, setDownloads] = useState<DownloadItem[]>([]);
  const [feeCategories, setFeeCategories] = useState<FeeCategory[]>([]);
  const [feeStructures, setFeeStructures] = useState<FeeStructure[]>([]);
  const [feePayments, setFeePayments] = useState<FeePayment[]>([]);
  const [classes, setClasses] = useState<ClassRoom[]>([
    { id: 'c6', name: '৬ষ্ঠ', code: '106' },
    { id: 'c7', name: '৭ম', code: '107' },
    { id: 'c8', name: '৮ম', code: '108' },
    { id: 'c9', name: '৯ম', code: '109' },
    { id: 'c10', name: '১০ম', code: '110' }
  ]);
  const [sections, setSections] = useState<Section[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [results, setResults] = useState<StudentResult[]>([]);
  const [applications, setApplications] = useState<AdmissionApplication[]>([]);
  const [routine, setRoutine] = useState<RoutineItem[]>([]);

  // Real-time synchronization with Firebase
  useEffect(() => {
    const unsubNotices = onSnapshot(query(collection(db, 'notices'), orderBy('date', 'desc')), (snapshot) => {
      setNotices(snapshot.docs.map(doc => doc.data() as Notice));
    });

    const unsubSettings = onSnapshot(doc(db, 'settings', 'school'), (doc) => {
      if (doc.exists()) setSchoolSettings(doc.data() as SchoolSettings);
    });

    const unsubUsers = onSnapshot(collection(db, 'users'), (snapshot) => {
      const users = snapshot.docs.map(doc => doc.data() as User);
      if (users.length > 0) setAllUsers(users);
    });

    const unsubApps = onSnapshot(collection(db, 'applications'), (snapshot) => {
      setApplications(snapshot.docs.map(doc => doc.data() as AdmissionApplication));
    });

    const unsubResults = onSnapshot(collection(db, 'results'), (snapshot) => {
      setResults(snapshot.docs.map(doc => doc.data() as StudentResult));
    });

    const unsubRoutine = onSnapshot(collection(db, 'routine'), (snapshot) => {
      setRoutine(snapshot.docs.map(doc => doc.data() as RoutineItem));
    });

    const unsubFees = onSnapshot(collection(db, 'feePayments'), (snapshot) => {
      setFeePayments(snapshot.docs.map(doc => doc.data() as FeePayment));
    });

    return () => {
      unsubNotices(); unsubSettings(); unsubUsers(); unsubApps(); unsubResults(); unsubRoutine(); unsubFees();
    };
  }, []);

  // Generic Firebase Write Functions
  const syncToFirebase = async (col: string, id: string, data: any) => {
    try { await setDoc(doc(db, col, id), data); } catch (e) { console.error("Sync Error", e); }
  };

  const deleteFromFirebase = async (col: string, id: string) => {
    try { await deleteDoc(doc(db, col, id)); } catch (e) { console.error("Delete Error", e); }
  };

  const addClass = (cls: ClassRoom) => syncToFirebase('classes', cls.id, cls);
  const updateClass = (cls: ClassRoom) => syncToFirebase('classes', cls.id, cls);
  const deleteClass = (id: string) => deleteFromFirebase('classes', id);

  const addSection = (sec: Section) => syncToFirebase('sections', sec.id, sec);
  const updateSection = (sec: Section) => syncToFirebase('sections', sec.id, sec);
  const deleteSection = (id: string) => deleteFromFirebase('sections', id);

  const addSubject = (sub: Subject) => syncToFirebase('subjects', sub.id, sub);
  const updateSubject = (sub: Subject) => syncToFirebase('subjects', sub.id, sub);
  const deleteSubject = (id: string) => deleteFromFirebase('subjects', id);

  const addFeeCategory = (cat: FeeCategory) => syncToFirebase('feeCategories', cat.id, cat);
  const updateFeeCategory = (cat: FeeCategory) => syncToFirebase('feeCategories', cat.id, cat);
  const deleteFeeCategory = (id: string) => deleteFromFirebase('feeCategories', id);

  const addFeeStructure = (fs: FeeStructure) => syncToFirebase('feeStructures', fs.id, fs);
  const updateFeeStructure = (fs: FeeStructure) => syncToFirebase('feeStructures', fs.id, fs);
  const deleteFeeStructure = (id: string) => deleteFromFirebase('feeStructures', id);

  const addFeePayment = (payment: FeePayment) => syncToFirebase('feePayments', payment.id, payment);
  const updateFeePayment = (payment: FeePayment) => syncToFirebase('feePayments', payment.id, payment);
  const deleteFeePayment = (id: string) => deleteFromFirebase('feePayments', id);

  const addResult = (result: StudentResult) => syncToFirebase('results', result.id, result);
  const updateResult = (result: StudentResult) => syncToFirebase('results', result.id, result);
  const deleteResult = (id: string) => deleteFromFirebase('results', id);

  const addRoutineItem = (item: RoutineItem) => syncToFirebase('routine', item.id, item);
  const updateRoutineItem = (item: RoutineItem) => syncToFirebase('routine', item.id, item);
  const deleteRoutineItem = (id: string) => deleteFromFirebase('routine', id);

  const updateSchoolSettings = (newSettings: Partial<SchoolSettings>) => {
    const updated = { ...schoolSettings, ...newSettings };
    syncToFirebase('settings', 'school', updated);
  };

  const addNotice = (notice: Notice) => syncToFirebase('notices', notice.id, notice);

  const updateAttendance = (record: AttendanceRecord) => syncToFirebase('attendance', record.id, record);
  const deleteAttendance = (id: string) => deleteFromFirebase('attendance', id);

  const updateUser = (updatedUser: User) => syncToFirebase('users', updatedUser.id, updatedUser);
  const deleteUser = (id: string) => deleteFromFirebase('users', id);
  const addUser = (user: User) => syncToFirebase('users', user.id, user);

  const addApplication = (app: AdmissionApplication) => syncToFirebase('applications', app.id, app);
  const deleteApplication = (id: string) => deleteFromFirebase('applications', id);
  const updateApplication = (updatedApp: AdmissionApplication) => syncToFirebase('applications', updatedApp.id, updatedApp);

  const addDownload = (item: DownloadItem) => syncToFirebase('downloads', item.id, item);
  const updateDownload = (item: DownloadItem) => syncToFirebase('downloads', item.id, item);
  const deleteDownload = (id: string) => deleteFromFirebase('downloads', id);

  return (
    <AppContext.Provider value={{
      currentUser, setCurrentUser, schoolSettings, updateSchoolSettings,
      notices, setNotices, allUsers, setAllUsers,
      attendance, results, routine, applications, downloads, addNotice, updateAttendance, deleteAttendance,
      addResult, updateResult, deleteResult,
      updateUser, deleteUser, addUser, addApplication, deleteApplication, updateApplication,
      classes, sections, subjects, 
      addClass, updateClass, deleteClass,
      addSection, updateSection, deleteSection,
      addSubject, updateSubject, deleteSubject,
      addRoutineItem, updateRoutineItem, deleteRoutineItem,
      feeCategories, feeStructures, feePayments,
      addFeeCategory, updateFeeCategory, deleteFeeCategory,
      addFeeStructure, updateFeeStructure, deleteFeeStructure,
      addFeePayment, updateFeePayment, deleteFeePayment,
      addDownload, updateDownload, deleteDownload
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
