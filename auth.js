// এই ফাইলটি আপনার প্রজেক্টের অ্যাথেনটিকেশন গেটওয়ে
// যখন আসল NextAuth সেটআপ করবেন, শুধু এই ফাংশনগুলোর ভেতরে আসল লজিক বসাবেন

export const auth = async () => {
  // ১. ডামি ইউজার (টেস্ট করার জন্য)। লগআউট অবস্থা দেখতে চাইলে এটি 'null' করুন।
  return {
    user: {
      name: "Mh Parvej",
      email: "parvej@example.com",
      role: "customer", //  | shop_owner | admin
    },
  };
};

export const signOut = async () => {
  // ২. লগআউট লজিক (ভবিষ্যতে এখানে NextAuth-এর signOut বসবে)
  console.log("Signing out...");
};

/**
 * 📝 টেস্ট রান গাইড:
 * ১. এই ফাইলটি আপনার রুট ডিরেক্টরিতে থাকতে হবে যাতে '@/auth' কাজ করে।
 * ২. লগআউট অবস্থা দেখতে 'return null;' লিখুন।
 */
