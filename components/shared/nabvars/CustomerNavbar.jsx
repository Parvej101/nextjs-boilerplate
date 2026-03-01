import { auth, signOut } from "@/auth";
import { siteConfig } from "@/config/site";
import { getAllCategories } from "@/lib/dbQueries";
import { LogOut, ShoppingCart } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import Logo from "../Logo";
import MobileMenu from "./MobileMenu";
import NavSearch from "./NavSearch";

export default async function CustomerNavbar() {
  const session = await auth();
  const user = session?.user;
  const categories = await getAllCategories();

  const { navLinks, name } = siteConfig;

  async function handleSignOut() {
    "use server";
    await signOut({ redirectTo: "/" });
  }

  return (
    <header className="bg-brand-primary text-brand-text-light sticky top-0 z-50 w-full shadow-md">
      {/* ================= MAIN NAVBAR ================= */}
      <div className="max-w-[1500px] mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-3">
        {/* LEFT SECTION */}
        <div className="flex items-center gap-2">
          <MobileMenu
            user={user}
            categories={categories}
            signOutAction={handleSignOut}
          />

          {/* Logo from siteConfig */}
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-90 transition"
          >
            <Logo />
          </Link>
        </div>

        {/* CENTER - Desktop Search */}
        <div className="hidden sm:block flex-1 max-w-3xl">
          <NavSearch categories={categories} />
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-4">
          {/* DYNAMIC CUSTOMER NAV LINKS (Desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            {navLinks.customer.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium hover:text-brand-secondary transition"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* ACCOUNT DROPDOWN */}
          <div className="hidden md:block group relative">
            <Link
              href={user ? "/profile" : "/login"}
              className="block px-2 py-1 rounded-md hover:bg-white/10 transition"
            >
              <p className="text-[11px] leading-none opacity-80">
                Hello, {user ? user.name?.split(" ")[0] : "Sign in"}
              </p>
              <p className="font-bold text-sm">Account</p>
            </Link>

            {/* DROPDOWN */}
            <div className="hidden group-hover:block absolute top-full right-0 w-56 bg-white text-brand-text-dark shadow-2xl border p-4 z-50 rounded-md mt-1">
              {user ? (
                <div className="space-y-3">
                  <p className="font-bold border-b pb-1">Welcome to {name}</p>

                  {navLinks.customer.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block text-xs hover:text-brand-accent"
                    >
                      {link.name}
                    </Link>
                  ))}

                  <Form action={handleSignOut} className="border-t pt-2">
                    <button
                      type="submit"
                      className="text-red-600 text-xs flex items-center gap-2"
                    >
                      <LogOut size={14} />
                      Sign Out
                    </button>
                  </Form>
                </div>
              ) : (
                <div className="text-center">
                  <Link
                    href="/login"
                    className="bg-brand-secondary block py-1.5 rounded-md font-bold text-sm text-black"
                  >
                    Sign in
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* CART */}
          <Link
            href="/cart"
            className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-white/10 transition relative"
          >
            <div className="relative">
              <ShoppingCart size={26} />
              <span className="absolute -top-1 -right-1 bg-brand-secondary text-black font-bold text-[10px] px-1 rounded-full">
                0
              </span>
            </div>
            <span className="hidden lg:block font-bold text-sm">Cart</span>
          </Link>
        </div>
      </div>

      {/* ================= MOBILE SEARCH ================= */}
      <div className="sm:hidden px-3 pb-2">
        <NavSearch categories={categories} />
      </div>
    </header>
  );
}
