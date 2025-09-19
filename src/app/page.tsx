"use client";

import {
  getDashboardStats,
  getCategoryData,
  getMostPopularBooks,
} from "@/utils/data";
import { Book, Users, BookOpen, BarChart3, TrendingUp } from "lucide-react";
import DoughnutChart from "@/components/DoughnutChart";

export default function Home() {
  const stats = getDashboardStats();
  const categoryData = getCategoryData();
  const popularBooks = getMostPopularBooks();

  return (
    <div className="p-2 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Page Title */}
        <div className="mb-5">
          <h1 className="text-3xl font-bold text-primary mb-2">لوحة التحكم</h1>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Books Card */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">
                  إجمالي الكتب
                </p>
                <p className="text-3xl font-bold text-primary">
                  {stats.totalBooks}
                </p>
              </div>
              <div className="h-12 w-12 bg-[#694427]/20 rounded-lg flex items-center justify-center">
                <Book className="h-6 w-6 text-[#93582b]" />
              </div>
            </div>
          </div>

          {/* Number of Borrowers Card */}
          <div className="bg-white rounded-xl shadow-sm  p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">
                  عدد المستعيرين
                </p>
                <p className="text-3xl font-bold text-primary">
                  {stats.numberOfBorrowers}
                </p>
              </div>
              <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-green-800" />
              </div>
            </div>
          </div>

          {/* Books Borrowed Card */}
          <div className="bg-white rounded-xl shadow-sm  p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">
                  الكتب المستعارة
                </p>
                <p className="text-3xl font-bold text-primary">
                  {stats.booksBorrowed}
                </p>
              </div>
              <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Charts and Lists Section */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Most Popular Books Section */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
              <div className="h-8 w-8 bg-red-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-red-600" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900">
                الكتب الأكثر شيوعاً
              </h2>
            </div>

            <div className="h-80 overflow-y-auto space-y-4 pr-2">
              {popularBooks.map((book, index) => (
                <div
                  key={book.id}
                  className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-blue-600">
                      {index + 1}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {book.title}
                    </h3>
                    <p className="text-xs text-gray-500 truncate">
                      {book.author}
                    </p>
                    <p className="text-xs text-gray-400">{book.category}</p>
                  </div>
                  <div className="flex-shrink-0">
                    <span className="text-sm font-medium text-gray-900">
                      {book.borrowCount}
                    </span>
                    <p className="text-xs text-gray-500">مرة</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Doughnut Chart Section  */}
          <div className="lg:col-span-3 bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-8 w-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="h-4 w-4 text-purple-900" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900">
                توزيع الكتب حسب التصنيف
              </h2>
            </div>
            <div className="flex flex-col lg:flex-row items-start lg:items-center p-4">
              {/* Category Legend */}
              <div className="lg:w-48 lg:order-1 w-full lg:h-full flex flex-col">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">
                  أصناف الكتب
                </h3>
                <div className="space-y-2 flex-1">
                  {categoryData.map((category, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-1"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-4 h-4 rounded-full flex-shrink-0"
                          style={{ backgroundColor: category.color }}
                        ></div>
                        <span className="text-sm text-gray-700">
                          {category.category}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-gray-900">
                        {category.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Doughnut Chart  */}
              <div className="flex-1 lg:order-2 flex justify-center items-center">
                <DoughnutChart data={categoryData} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
