"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { books as initialBooks } from "@/utils/data";
import { Search, ChevronLeft, ChevronRight, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useMemo, useEffect } from "react";
import BookDialog from "./BookDialog";
import { Book } from "@/utils/types";
import { toast } from "sonner";

export default function Books() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [allBooks, setAllBooks] = useState<Book[]>([]);
  const itemsPerPage = 5;

  useEffect(() => {
    const storedBooks = localStorage.getItem("fahras-books");
    if (storedBooks) {
      setAllBooks(JSON.parse(storedBooks));
    } else {
      setAllBooks(initialBooks);
      localStorage.setItem("fahras-books", JSON.stringify(initialBooks));
    }
  }, []);

  const filteredBooks = useMemo(() => {
    if (!searchTerm.trim()) {
      return allBooks;
    }

    return allBooks.filter(
      (book: Book) =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (book.borrowedBy &&
          book.borrowedBy.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [searchTerm, allBooks]);

  const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentBooks = filteredBooks.slice(startIndex, endIndex);

  useMemo(() => {
    setCurrentPage(1);
  }, []);

  const handleEditBook = (
    bookId: number,
    updatedBook: {
      title: string;
      author: string;
      category: string;
    }
  ) => {
    const updatedBooks = allBooks.map((book) =>
      book.id === bookId ? { ...book, ...updatedBook } : book
    );

    setAllBooks(updatedBooks);
    localStorage.setItem("fahras-books", JSON.stringify(updatedBooks));

    toast.success("تم تحديث الكتاب بنجاح!", {
      description: `تم تحديث "${updatedBook.title}" بنجاح`,
      duration: 3000,
    });
  };

  const handleDelete = (bookId: number) => {
    const bookToDelete = allBooks.find((book) => book.id === bookId);
    if (confirm("هل أنت متأكد من حذف هذا الكتاب؟")) {
      const updatedBooks = allBooks.filter((book) => book.id !== bookId);
      setAllBooks(updatedBooks);
      localStorage.setItem("fahras-books", JSON.stringify(updatedBooks));

      toast.success("تم حذف الكتاب بنجاح!", {
        description: `تم حذف "${bookToDelete?.title}" من المكتبة`,
        duration: 3000,
      });
    }
  };

  const handleAddBook = (newBook: {
    title: string;
    author: string;
    category: string;
  }) => {
    const newId =
      allBooks.length > 0
        ? Math.max(...allBooks.map((book) => book.id)) + 1
        : 1;

    const bookToAdd: Book = {
      id: newId,
      title: newBook.title,
      author: newBook.author,
      category: newBook.category,
      available: true,
    };

    const updatedBooks = [...allBooks, bookToAdd];
    setAllBooks(updatedBooks);

    localStorage.setItem("fahras-books", JSON.stringify(updatedBooks));

    toast.success("تم إضافة الكتاب بنجاح!", {
      description: `تم إضافة "${bookToAdd.title}" إلى المكتبة`,
      duration: 3000,
    });
  };

  return (
    <div className="flex flex-col gap-4 p-2">
      <h1 className="font-bold text-3xl text-primary">قائمة الكتب</h1>
      <div className="w-full flex justify-between items-center">
        <div className="w-1/3 rounded-lg border border-gray-200 h-12 flex items-center px-4 bg-white">
          <Search className="w-5 h-5 text-gray-400 ml-3" />
          <input
            type="text"
            placeholder="ابحث عن كتاب..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full outline-none text-gray-700"
          />
        </div>
        <BookDialog mode="add" onAddBook={handleAddBook} />
      </div>
      <div className="w-full">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>رقم الكتاب</TableHead>
              <TableHead>العنوان</TableHead>
              <TableHead>المؤلف</TableHead>
              <TableHead>التصنيف</TableHead>
              <TableHead>الحالة</TableHead>
              <TableHead>المستعير</TableHead>
              <TableHead>تاريخ الإرجاع</TableHead>
              <TableHead>الإجراءات</TableHead>
            </TableRow>
          </TableHeader>
          {currentBooks.length > 0 ? (
            <TableBody>
              {currentBooks.map((book: Book) => (
                <TableRow key={book.id}>
                  <TableCell className="font-medium">{book.id}</TableCell>
                  <TableCell>{book.title}</TableCell>
                  <TableCell>{book.author}</TableCell>
                  <TableCell>{book.category}</TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        book.available
                          ? "bg-green-100 text-green-800 border border-green-200"
                          : "bg-red-100 text-red-800 border border-red-200"
                      }`}
                    >
                      {book.available ? "متاح" : "مستعار"}
                    </span>
                  </TableCell>
                  <TableCell>{book.borrowedBy || "-"}</TableCell>
                  <TableCell>{book.dueDate || "-"}</TableCell>
                  <TableCell>
                    <div className="flex justify-center items-center gap-2">
                      <BookDialog
                        mode="edit"
                        book={book}
                        onEditBook={handleEditBook}
                        trigger={
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-blue-600 hover:bg-blue-50"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        }
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(book.id)}
                        className="h-8 w-8 p-0 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          ) : (
            <TableBody>
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="h-24 text-red-400 text-center"
                >
                  لا يوجد كتب مطابقة للبحث
                </TableCell>
              </TableRow>
            </TableBody>
          )}
        </Table>
      </div>

      {filteredBooks.length > 0 && (
        <div className="flex items-center justify-between px-2">
          <div className="text-sm text-gray-700">
            عرض {startIndex + 1} إلى {Math.min(endIndex, filteredBooks.length)}{" "}
            من {filteredBooks.length} كتاب
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-1"
            >
              <ChevronRight className="w-4 h-4" />
              السابق
            </Button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className="w-8 h-8 p-0"
                  >
                    {page}
                  </Button>
                )
              )}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="flex items-center gap-1"
            >
              التالي
              <ChevronLeft className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
