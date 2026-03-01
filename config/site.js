const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const siteConfig = {
  name: "Primo BD",
  logo: {
    iconSrc: "/logo.png", // এখানে আপনার সেই ৫০০x৫০০ ইমেজটি থাকবে
    showIcon: true, // আইকন দেখাতে চাইলে true
    showText: true, // টেক্সট দেখাতে চাইলে true
    textFirst: "primo",
    textSecond: "BD",
    sellerBadge: "seller central",
  },

  // ৩. কন্টাক্ট এবং সোশ্যাল লিংক
  contact: {
    email: "support@gadgetsbd.com",
    phone: "+8801700000000",
    address: "Dhaka, Bangladesh",
  },

  social: {
    facebook: "https://facebook.com/yourpage",
    twitter: "https://twitter.com/yourprofile",
    instagram: "https://instagram.com/yourprofile",
  },

  // ৪. নেভিগেশন লিংক (সহজে ম্যানেজ করার জন্য)
  navLinks: {
    customer: [
      { name: "Orders", href: "/orders" },
      { name: "Wishlist", href: "/wishlist" },
    ],
    seller: [
      { name: "Catalog", href: "/inventory" },
      { name: "Orders", href: "/orders" },
      { name: "Add Product", href: "/inventory/create" },
    ],
  },
};
