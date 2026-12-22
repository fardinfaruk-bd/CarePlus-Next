"use client";

import { useState } from "react";
import { Avatar, Button, Dropdown, Spinner } from "@heroui/react";
import { Bars, Xmark } from "@gravity-ui/icons";
import BrandLogo from "@/components/BrandLogo";
import { NAV_LINKS } from "@/data/careplusData";
import Link from "next/link";
import { signOut, useSession } from "@/lib/auth-client";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { data: session, isPending } = useSession();
  const user = session?.user;
  console.log(user);

  const handleCloseMenu = () => setIsMobileMenuOpen(false);
  const handleLogout = async () => {
    await signOut();
    router.refresh();
  };

  const pathname = usePathname();
    
  

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant/60">
      <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-lg">
        {/* CarePlus Logo */}
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-gutter-xl"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-label text-label-lg transition-colors duration-state-change ${pathname === link.href
                  ? "text-light-primary hover:text-light-primary-container"
                  : "text-light-on-surface-variant hover:text-light-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Auth Actions + Mobile Menu Button */}
        <div className="flex items-center gap-gutter-sm">
          <div>
            {isPending ? (
              <Spinner size="sm" color="primary" />
            ) : user ? (
              <div className="flex items-center gap-3">
                <Dropdown placement="bottom end">
                  <Dropdown.Trigger>
                    <Avatar>
                      <Avatar.Image
                        referrerPolicy="no-referrer"
                        alt={user?.name}
                        src={user?.image}
                      />
                      <Avatar.Fallback>{user?.name?.charAt(0)}</Avatar.Fallback>
                    </Avatar>
                  </Dropdown.Trigger>
                  <Dropdown.Popover>
                    <Dropdown.Menu aria-label="Profile Actions">
                      <Dropdown.Item
                        id="profile"
                        textValue="Profile"
                        className="p-0"
                      >
                        <Link
                          href="/profile"
                          className="flex w-full px-3 py-2 font-medium text-zinc-700 no-underline"
                        >
                          Profile
                        </Link>
                      </Dropdown.Item>
                      <Dropdown.Item
                        id="logout"
                        color="danger"
                        className="text-danger font-medium px-3 py-2"
                        onClick={handleLogout}
                      >
                        Logout
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown.Popover>
                </Dropdown>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-3">
                <Link
                  href={"/login"}
                  type="button"
                  variant="ghost"
                  className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 h-auto rounded-md bg-transparent text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  Login
                </Link>

                <Link
                  href="register"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          <Button
            type="button"
            isIconOnly
            variant="outline"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
            onPress={() => setIsMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            {isMobileMenuOpen ? (
              <Xmark className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Bars className="w-5 h-5" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="lg:hidden border-t border-light-outline-variant/60 bg-light-surface-container-lowest px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={handleCloseMenu}
              className={`font-label text-label-lg py-2 ${
                link.isActive ? "text-light-primary" : "text-light-on-surface"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col items-center gap-gutter-sm">
            <Link
              href={"/login"}
              type="button"
              variant="outline"
              className=" flex items-center justify-center w-full border-2 border-text-light-primary gap-2 px-4 py-2.5 h-auto rounded-md bg-transparent text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="flex items-center justify-center w-full gap-2 px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
            >
              Get Started
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
