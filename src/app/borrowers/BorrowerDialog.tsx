"use client";

import { useState, ReactNode } from "react";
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
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { Borrower } from "@/utils/types";

interface BorrowerDialogProps {
  mode: "add" | "edit";
  borrower?: Borrower;
  onAddBorrower?: (borrower: { name: string; email: string }) => void;
  onEditBorrower?: (
    borrowerId: number,
    borrower: { name: string; email: string }
  ) => void;
  trigger?: ReactNode;
}

export default function BorrowerDialog({
  mode,
  borrower,
  onAddBorrower,
  onEditBorrower,
  trigger,
}: BorrowerDialogProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: borrower?.name || "",
    email: borrower?.email || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      alert("يرجى ملء جميع الحقول المطلوبة");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("يرجى إدخال بريد إلكتروني صحيح");
      return;
    }

    if (mode === "add" && onAddBorrower) {
      onAddBorrower(formData);
    } else if (mode === "edit" && onEditBorrower && borrower) {
      onEditBorrower(borrower.id, formData);
    }

    setFormData({ name: "", email: "" });
    setOpen(false);
  };


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            إضافة مستعير
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-right">
            {mode === "add" ? "إضافة مستعير جديد" : "تعديل بيانات المستعير"}
          </DialogTitle>
          <DialogDescription className="text-right">
            {mode === "add"
              ? "قم بإدخال بيانات المستعير الجديد أدناه"
              : "قم بتحديث بيانات المستعير أدناه"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="name">اسم المستعير *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="أدخل اسم المستعير"
              required
              className="text-right"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">البريد الإلكتروني *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="أدخل البريد الإلكتروني"
              required
              className="text-left"
              dir="ltr"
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
              {mode ? "تحديث" : "حفظ"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
