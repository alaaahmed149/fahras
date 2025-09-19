import {
  Book,
  Borrower,
  DashboardStats,
  CategoryData,
  PopularBook,
} from "./types";

export const books: Book[] = [
  {
    id: 1,
    title: "مقدمة ابن خلدون",
    author: "ابن خلدون",
    category: "تاريخ",
    available: false,
    borrowedBy: "أحمد علي",
    dueDate: "2025-09-25",
  },
  {
    id: 2,
    title: "البداية والنهاية",
    author: "ابن كثير",
    category: "دين",
    available: true,
  },
  {
    id: 3,
    title: "رجال حول الرسول",
    author: "خالد محمد خالد",
    category: "سيرة",
    available: true,
  },
  {
    id: 4,
    title: "ألف ليلة وليلة",
    author: "مجهول",
    category: "أدب",
    available: false,
    borrowedBy: "ليلى حسن",
    dueDate: "2025-09-20",
  },
  {
    id: 5,
    title: "الأسود يليق بك",
    author: "أحلام مستغانمي",
    category: "رواية",
    available: true,
  },
  {
    id: 6,
    title: "مئة عام من العزلة",
    author: "غابرييل غارثيا ماركيث",
    category: "رواية",
    available: false,
    borrowedBy: "محمد سالم",
    dueDate: "2025-10-01",
  },
  {
    id: 7,
    title: "الطريق إلى القرآن",
    author: "محمد الغزالي",
    category: "دين",
    available: true,
  },
  {
    id: 8,
    title: "زمن الخيول البيضاء",
    author: "إبراهيم نصر الله",
    category: "رواية",
    available: true,
  },
  {
    id: 9,
    title: "الخبز الحافي",
    author: "محمد شكري",
    category: "سيرة",
    available: false,
    borrowedBy: "نورا أحمد",
    dueDate: "2025-09-30",
  },
  {
    id: 10,
    title: "يوميات نائب في الأرياف",
    author: "توفيق الحكيم",
    category: "أدب",
    available: true,
  },
  {
    id: 11,
    title: "الأيام",
    author: "طه حسين",
    category: "سيرة",
    available: true,
  },
  {
    id: 12,
    title: "حديث الصباح والمساء",
    author: "عدنان الصالح",
    category: "شعر",
    available: false,
    borrowedBy: "سارة علي",
    dueDate: "2025-10-05",
  },
  {
    id: 13,
    title: "الحرافيش",
    author: "نجيب محفوظ",
    category: "رواية",
    available: true,
  },
  {
    id: 14,
    title: "فقه السيرة",
    author: "محمد الغزالي",
    category: "دين",
    available: true,
  },
  {
    id: 15,
    title: "الطنطورية",
    author: "رضوى عاشور",
    category: "رواية",
    available: false,
    borrowedBy: "عمر حسن",
    dueDate: "2025-10-10",
  },
  {
    id: 16,
    title: "في الطفولة",
    author: "عبد المجيد بن جلون",
    category: "سيرة",
    available: true,
  },
  {
    id: 17,
    title: "الكامل في التاريخ",
    author: "ابن الأثير",
    category: "تاريخ",
    available: true,
  },
  {
    id: 18,
    title: "ذاكرة الجسد",
    author: "أحلام مستغانمي",
    category: "رواية",
    available: false,
    borrowedBy: "فاطمة محمد",
    dueDate: "2025-10-15",
  },
  {
    id: 19,
    title: "الأجوبة الفاخرة",
    author: "شوقي ضيف",
    category: "أدب",
    available: true,
  },
  {
    id: 20,
    title: "رحلة ابن بطوطة",
    author: "ابن بطوطة",
    category: "رحلات",
    available: true,
  },
  {
    id: 21,
    title: "الأغاني",
    author: "أبو الفرج الأصفهاني",
    category: "أدب",
    available: false,
    borrowedBy: "خالد يوسف",
    dueDate: "2025-10-20",
  },
  {
    id: 22,
    title: "تاريخ الطبري",
    author: "الطبري",
    category: "تاريخ",
    available: true,
  },
  {
    id: 23,
    title: "الجحيم",
    author: "هنري زغيب",
    category: "شعر",
    available: true,
  },
  {
    id: 24,
    title: "عصر السموم",
    author: "غادة السمان",
    category: "رواية",
    available: false,
    borrowedBy: "مريم سليم",
    dueDate: "2025-11-01",
  },
  {
    id: 25,
    title: "حي بن يقظان",
    author: "ابن طفيل",
    category: "فلسفة",
    available: true,
  },
];

export const borrowers: Borrower[] = [
  {
    id: 1,
    name: "أحمد علي",
    email: "ahmed@example.com",
    borrowedBooks: [1],
  },
  {
    id: 2,
    name: "ليلى حسن",
    email: "layla@example.com",
    borrowedBooks: [4],
  },
  {
    id: 3,
    name: "محمد سالم",
    email: "mohammed.salem@example.com",
    borrowedBooks: [6],
  },
  {
    id: 4,
    name: "نورا أحمد",
    email: "nora.ahmed@example.com",
    borrowedBooks: [9],
  },
  {
    id: 5,
    name: "سارة علي",
    email: "sara.ali@example.com",
    borrowedBooks: [12],
  },
  {
    id: 6,
    name: "عمر حسن",
    email: "omar.hassan@example.com",
    borrowedBooks: [15],
  },
  {
    id: 7,
    name: "فاطمة محمد",
    email: "fatima.mohammed@example.com",
    borrowedBooks: [18],
  },
  {
    id: 8,
    name: "خالد يوسف",
    email: "khalid.youssef@example.com",
    borrowedBooks: [21],
  },
  {
    id: 9,
    name: "مريم سليم",
    email: "mariam.saleem@example.com",
    borrowedBooks: [24],
  },
  {
    id: 10,
    name: "يوسف عبدالله",
    email: "youssef.abdullah@example.com",
    borrowedBooks: [],
  },
  {
    id: 11,
    name: "زينب إبراهيم",
    email: "zainab.ibrahim@example.com",
    borrowedBooks: [],
  },
  {
    id: 12,
    name: "طارق المنصور",
    email: "tarek.mansour@example.com",
    borrowedBooks: [],
  },
  {
    id: 13,
    name: "رنا الخليل",
    email: "rana.khalil@example.com",
    borrowedBooks: [],
  },
  {
    id: 14,
    name: "حسام الدين",
    email: "hussam.aldin@example.com",
    borrowedBooks: [],
  },
  {
    id: 15,
    name: "دعاء سعد",
    email: "doaa.saad@example.com",
    borrowedBooks: [],
  },
  {
    id: 16,
    name: "ماجد الشريف",
    email: "majed.sharif@example.com",
    borrowedBooks: [],
  },
  {
    id: 17,
    name: "هدى النجار",
    email: "huda.najjar@example.com",
    borrowedBooks: [],
  },
  {
    id: 18,
    name: "عادل رمضان",
    email: "adel.ramadan@example.com",
    borrowedBooks: [],
  },
  {
    id: 19,
    name: "ياسمين الطيب",
    email: "yasmin.tayeb@example.com",
    borrowedBooks: [],
  },
  {
    id: 20,
    name: "بشار الحكيم",
    email: "bashar.hakim@example.com",
    borrowedBooks: [],
  },
];

// Dashboard utility functions
export const getDashboardStats = (
  booksData?: Book[],
  borrowersData?: Borrower[]
): DashboardStats => {
  const currentBooks = booksData || books;
  const currentBorrowers = borrowersData || borrowers;

  const totalBooks = currentBooks.length;

  const numberOfBorrowers = currentBorrowers.length;

  const booksBorrowed = currentBooks.filter((book) => !book.available).length;

  return {
    totalBooks,
    numberOfBorrowers,
    booksBorrowed,
  };
};

export const getCategoryData = (booksData?: Book[]): CategoryData[] => {
  const currentBooks = booksData || books;
  const categoryCount: { [key: string]: number } = {};

  currentBooks.forEach((book) => {
    categoryCount[book.category] = (categoryCount[book.category] || 0) + 1;
  });

  const categoryColors: { [key: string]: string } = {
    رواية: "#8B4513", // Brown
    دين: "#D2691E", // Chocolate
    تاريخ: "#CD853F", // Peru
    أدب: "#DEB887", // BurlyWood
    سيرة: "#F4A460", // SandyBrown
    شعر: "#D2B48C", // Tan
    رحلات: "#BC8F8F", // RosyBrown
    فلسفة: "#A0522D", // Sienna
  };

  return Object.entries(categoryCount).map(([category, count]) => ({
    category,
    count,
    color: categoryColors[category] || "#8B4513", 
  }));
};

export const getMostPopularBooks = (): PopularBook[] => {
  return [
    {
      id: 1,
      title: "مقدمة ابن خلدون",
      author: "ابن خلدون",
      borrowCount: 45,
      category: "تاريخ",
    },
    {
      id: 4,
      title: "ألف ليلة وليلة",
      author: "مجهول",
      borrowCount: 42,
      category: "أدب",
    },
    {
      id: 13,
      title: "الحرافيش",
      author: "نجيب محفوظ",
      borrowCount: 38,
      category: "رواية",
    },
    {
      id: 18,
      title: "ذاكرة الجسد",
      author: "أحلام مستغانمي",
      borrowCount: 35,
      category: "رواية",
    },
    {
      id: 2,
      title: "البداية والنهاية",
      author: "ابن كثير",
      borrowCount: 32,
      category: "دين",
    },
    {
      id: 11,
      title: "الأيام",
      author: "طه حسين",
      borrowCount: 29,
      category: "سيرة",
    },
    {
      id: 6,
      title: "مئة عام من العزلة",
      author: "غابرييل غارثيا ماركيث",
      borrowCount: 27,
      category: "رواية",
    },
    {
      id: 10,
      title: "يوميات نائب في الأرياف",
      author: "توفيق الحكيم",
      borrowCount: 24,
      category: "أدب",
    },
  ];
};

export const getAdditionalMetrics = (
  booksData?: Book[],
  borrowersData?: Borrower[]
) => {
  const currentBooks = booksData || books;
  const currentBorrowers = borrowersData || borrowers;

  const activeBorrowers = currentBorrowers.filter(
    (borrower) => borrower.borrowedBooks.length > 0
  ).length;

  const availableBooks = currentBooks.filter((book) => book.available).length;

  const categoryData = getCategoryData(currentBooks);
  const mostPopularCategory = categoryData.reduce((prev, current) =>
    prev.count > current.count ? prev : current
  );

  return {
    activeBorrowers,
    availableBooks,
    mostPopularCategory: mostPopularCategory.category,
    totalCategories: categoryData.length,
  };
};
