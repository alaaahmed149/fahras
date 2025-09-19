export interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  available: boolean;
  borrowedBy?: string;
  dueDate?: string;
}

export interface Borrower {
  id: number;
  name: string;
  email: string;
  borrowedBooks: number[];
}

// Dashboard interfaces
export interface DashboardStats {
  totalBooks: number;
  numberOfBorrowers: number;
  booksBorrowed: number;
}

export interface CategoryData {
  category: string;
  count: number;
  color: string;
}

export interface PopularBook {
  id: number;
  title: string;
  author: string;
  borrowCount: number;
  category: string;
}
