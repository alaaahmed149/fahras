"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Edit } from "lucide-react";
import { Book } from "@/utils/types";

interface BookDialogProps {
  mode?: "add" | "edit";
  book?: Book;
  trigger?: React.ReactNode;
  onAddBook?: (book: {
    title: string;
    author: string;
    category: string;
  }) => void;
  onEditBook?: (
    bookId: number,
    updatedBook: {
      title: string;
      author: string;
      category: string;
    }
  ) => void;
}

export default function BookDialog({
  mode = "add",
  book,
  trigger,
  onAddBook,
  onEditBook,
}: BookDialogProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
  });

  useEffect(() => {
    if (mode === "edit" && book) {
      setFormData({
        title: book.title,
        author: book.author,
        category: book.category,
      });
    } else {
      setFormData({ title: "", author: "", category: "" });
    }
  }, [mode, book, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.author.trim() ||
      !formData.category.trim()
    ) {
      alert("يرجى ملء جميع الحقول");
      return;
    }

    if (mode === "add" && onAddBook) {
      onAddBook(formData);
    } else if (mode === "edit" && onEditBook && book) {
      onEditBook(book.id, formData);
    }

    setFormData({ title: "", author: "", category: "" });
    setOpen(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const isEditMode = mode === "edit";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="flex items-center gap-2">
            {isEditMode ? (
              <Edit className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
            {isEditMode ? "تعديل" : "إضافة كتاب"}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-right">
            {isEditMode ? "تعديل الكتاب" : "إضافة كتاب جديد"}
          </DialogTitle>
          <DialogDescription className="text-right">
            {isEditMode
              ? "قم بتعديل معلومات الكتاب في النموذج أدناه"
              : "أدخل معلومات الكتاب الجديد في النموذج أدناه"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="title"
              className="text-sm font-medium text-gray-700 block text-right"
            >
              عنوان الكتاب *
            </label>
            <Input
              id="title"
              placeholder="أدخل عنوان الكتاب..."
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              className="text-right"
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="author"
              className="text-sm font-medium text-gray-700 block text-right"
            >
              المؤلف *
            </label>
            <Input
              id="author"
              placeholder="أدخل اسم المؤلف..."
              value={formData.author}
              onChange={(e) => handleInputChange("author", e.target.value)}
              className="text-right"
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="category"
              className="text-sm font-medium text-gray-700 block text-right"
            >
              التصنيف *
            </label>
            <Input
              id="category"
              placeholder="أدخل تصنيف الكتاب..."
              value={formData.category}
              onChange={(e) => handleInputChange("category", e.target.value)}
              className="text-right"
              required
            />
          </div>

          <DialogFooter className="flex gap-1 justify-end pt-4">
            <Button
              type="button"
              onClick={() => setOpen(false)}
              className="bg-red-100 text-black hover:bg-red-300 transition duration-300"
            >
              إلغاء
            </Button>
            <Button
              type="submit"
              className="bg-[#273769] hover:bg-[#273769]/90 transition duration-300 text-white"
            >
              {isEditMode ? "تحديث" : "حفظ"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
