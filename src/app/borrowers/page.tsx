"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { borrowers as initialBorrowers, books } from "@/utils/data";
import { Search, ChevronLeft, ChevronRight, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useMemo, useEffect } from "react";
import { Borrower } from "@/utils/types";
import { toast } from "sonner";
import BorrowerDialog from "./BorrowerDialog";

export default function Borrowers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [allBorrowers, setAllBorrowers] = useState<Borrower[]>([]);
  const itemsPerPage = 5;

  useEffect(() => {
    const storedBorrowers = localStorage.getItem("fahras-borrowers");
    if (storedBorrowers) {
      setAllBorrowers(JSON.parse(storedBorrowers));
    } else {
      setAllBorrowers(initialBorrowers);
      localStorage.setItem(
        "fahras-borrowers",
        JSON.stringify(initialBorrowers)
      );
    }
  }, []);

  const filteredBorrowers = useMemo(() => {
    if (!searchTerm.trim()) {
      return allBorrowers;
    }

    return allBorrowers.filter(
      (borrower: Borrower) =>
        borrower.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        borrower.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, allBorrowers]);

  const totalPages = Math.ceil(filteredBorrowers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentBorrowers = filteredBorrowers.slice(startIndex, endIndex);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const handleEdit = (
    borrowerId: number,
    updatedBorrower: { name: string; email: string }
  ) => {
    const updatedBorrowers = allBorrowers.map((borrower) =>
      borrower.id === borrowerId
        ? { ...borrower, ...updatedBorrower }
        : borrower
    );

    setAllBorrowers(updatedBorrowers);
    localStorage.setItem("fahras-borrowers", JSON.stringify(updatedBorrowers));

    toast.success("تم تحديث بيانات المستعير بنجاح!", {
      description: `تم تحديث "${updatedBorrower.name}" بنجاح`,
      duration: 3000,
    });
  };

  const handleDelete = (borrowerId: number) => {
    const borrowerToDelete = allBorrowers.find(
      (borrower) => borrower.id === borrowerId
    );
    if (confirm("هل أنت متأكد من حذف هذا المستعير؟")) {
      const updatedBorrowers = allBorrowers.filter(
        (borrower) => borrower.id !== borrowerId
      );
      setAllBorrowers(updatedBorrowers);

      localStorage.setItem(
        "fahras-borrowers",
        JSON.stringify(updatedBorrowers)
      );

      toast.success("تم حذف المستعير بنجاح!", {
        description: `تم حذف "${borrowerToDelete?.name}" من النظام`,
        duration: 3000,
      });
    }
  };

  const handleAddBorrower = (newBorrower: { name: string; email: string }) => {
    const newId =
      allBorrowers.length > 0
        ? Math.max(...allBorrowers.map((borrower) => borrower.id)) + 1
        : 1;

    const borrowerToAdd: Borrower = {
      id: newId,
      name: newBorrower.name,
      email: newBorrower.email,
      borrowedBooks: [],
    };

    const updatedBorrowers = [...allBorrowers, borrowerToAdd];
    setAllBorrowers(updatedBorrowers);

    localStorage.setItem("fahras-borrowers", JSON.stringify(updatedBorrowers));

    toast.success("تم إضافة المستعير بنجاح!", {
      description: `تم إضافة "${borrowerToAdd.name}" إلى النظام`,
      duration: 3000,
    });
  };

  return (
    <div className="flex flex-col gap-4 p-2">
      <h1 className="font-bold text-3xl text-primary">قائمة المستعيرين</h1>
      <div className="w-full flex justify-between items-center">
        <div className="w-1/3 rounded-lg border border-gray-200 h-12 flex items-center px-4 bg-white">
          <Search className="w-5 h-5 text-gray-400 ml-3" />
          <input
            type="text"
            placeholder="ابحث عن مستعير..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full outline-none text-gray-700"
          />
        </div>
        <BorrowerDialog mode="add" onAddBorrower={handleAddBorrower} />
      </div>
      <div className="w-full">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>رقم المستعير</TableHead>
              <TableHead>الاسم</TableHead>
              <TableHead>البريد الإلكتروني</TableHead>
              <TableHead>عدد الكتب المستعارة</TableHead>
              <TableHead>الكتب المستعارة</TableHead>
              <TableHead>الإجراءات</TableHead>
            </TableRow>
          </TableHeader>
          {currentBorrowers.length > 0 ? (
            <TableBody>
              {currentBorrowers.map((borrower: Borrower) => (
                <TableRow key={borrower.id}>
                  <TableCell className="font-medium">{borrower.id}</TableCell>
                  <TableCell>{borrower.name}</TableCell>
                  <TableCell>{borrower.email}</TableCell>
                  <TableCell>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                      {borrower.borrowedBooks.length}
                    </span>
                  </TableCell>
                  <TableCell>
                    {borrower.borrowedBooks.length > 0
                      ? books[borrower.borrowedBooks[0] - 1]?.title
                      : "لا توجد كتب مستعارة"}
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-center items-center gap-2">
                      <BorrowerDialog
                        mode="edit"
                        borrower={borrower}
                        onEditBorrower={handleEdit}
                        trigger={
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 hover:bg-blue-50"
                          >
                            <Edit className="w-4 h-4 text-blue-600" />
                          </Button>
                        }
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(borrower.id)}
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
                  colSpan={6}
                  className="h-24 text-red-400 text-center"
                >
                  لا يوجد مستعيرين مطابقين للبحث
                </TableCell>
              </TableRow>
            </TableBody>
          )}
        </Table>
      </div>

      {/* Pagination Controls */}
      {filteredBorrowers.length > 0 && (
        <div className="flex items-center justify-between px-2">
          <div className="text-sm text-gray-700">
            عرض {startIndex + 1} إلى{" "}
            {Math.min(endIndex, filteredBorrowers.length)} من{" "}
            {filteredBorrowers.length} مستعير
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
