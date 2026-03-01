"use client";
import { ChevronRight, LogOut, Menu, User, X } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import { useState } from "react";

export default function MobileMenu({ user, categories, signOutAction }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* ১. হ্যামবার্গার আইকন বাটন */}
      <button
        onClick={() => setIsOpen(true)}
        className="p-1 hover:outline rounded-sm border border-transparent hover:border-white sm:hidden"
      >
        <Menu className="w-7 h-7 text-white" />
      </button>

      {/* ২. মেনু ড্রয়ার (ওভারলে) */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex">
          {/* কালো ব্যাকগ্রাউন্ড (ক্লিক করলে বন্ধ হবে) */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* সাদা ড্রয়ার কন্টেন্ট */}
          <div className="relative w-[280px] bg-white h-full flex flex-col animate-in slide-in-from-left duration-300">
            {/* ৩. ড্রয়ার হেডার (ইউজার ইনফো) */}
            <div className="bg-brand-primary p-4 flex items-center gap-3 text-white">
              <User className="w-8 h-8 p-1 bg-gray-200 rounded-full text-brand-primary" />
              <p className="font-bold">
                Hello, {user ? user.name.split(" ")[0] : "Sign in"}
              </p>
              <button onClick={() => setIsOpen(false)} className="ml-auto">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* ৪. ড্রয়ার বডি (লিঙ্কসমূহ) */}
            <div className="flex-1 overflow-y-auto py-4 text-brand-text-dark">
              <p className="px-6 font-bold text-lg mb-2">Shop by Category</p>
              <div className="space-y-1">
                {categories?.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/products?category=${cat.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between px-6 py-3 hover:bg-gray-100 transition-colors"
                  >
                    <span className="text-sm">{cat.name}</span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </Link>
                ))}
              </div>

              <div className="border-t my-4" />

              <p className="px-6 font-bold text-lg mb-2">Help & Settings</p>
              <Link
                href="/profile"
                onClick={() => setIsOpen(false)}
                className="block px-6 py-3 text-sm hover:bg-gray-100"
              >
                Your Account
              </Link>
              {user ? (
                <Form action={signOutAction}>
                  <button
                    type="submit"
                    className="w-full text-left px-6 py-3 text-sm text-red-600 flex items-center gap-2 hover:bg-red-50"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </Form>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="block px-6 py-3 text-sm text-blue-600 font-bold"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
