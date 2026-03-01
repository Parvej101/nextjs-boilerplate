import { Search } from "lucide-react";
import Form from "next/form";

export default function NavSearch({ categories = [] }) {
  return (
    <Form
      action="/products"
      className="flex w-full h-9 sm:h-10 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-brand-secondary"
    >
      {/* মোবাইলে ড্রপডাউনটি আরও ছোট করা হয়েছে */}
      <select
        name="category"
        className="bg-gray-100 text-brand-text-dark text-[10px] sm:text-xs px-1 sm:px-2 border-r border-gray-300 outline-none max-w-[60px] sm:max-w-[100px]"
      >
        <option value="all">All</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.slug}>
            {cat.name}
          </option>
        ))}
      </select>

      {/* min-w-0 ইনপুটকে স্ক্রিনের ভেতরে থাকতে বাধ্য করে */}
      <input
        required
        name="q"
        type="text"
        placeholder="Search..."
        className="flex-1 min-w-0 px-2 text-brand-text-dark bg-white outline-none text-xs sm:text-sm"
      />

      <button
        type="submit"
        className="bg-brand-secondary px-3 sm:px-5 flex items-center justify-center"
      >
        <Search className="w-4 sm:w-5 h-5 text-brand-text-dark" />
      </button>
    </Form>
  );
}
