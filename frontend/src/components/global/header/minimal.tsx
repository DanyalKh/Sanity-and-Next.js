"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import type { HeaderProps } from ".";
import { HeaderLogo, HeaderCTAButton, createHeaderClassName } from "./shared";
import { urlFor } from "@/sanity/client";

export default function Minimal({
  title,
  logo,
  navigationItems = [],
  primaryNavigation = [],
  ctaButtons = [],
  announcement = [],
  locale: currentLocaleFromProps,
  dictionary
}: HeaderProps) {
  const locale = currentLocaleFromProps;

  const [scrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const siteName = title;
  const headerClasses = createHeaderClassName("minimal", scrolled);

  return (
    <header className={headerClasses}>
      {/* top row: logo + utilities (same as before) */}
      <div className="container px-4 md:px-2 mx-auto min-h-20 flex items-center justify-between">
        {/* LEFT SECTION */}
        <div className="flex justify-start">
          <HeaderLogo logo={logo} title={siteName} locale={locale} />
        </div>

        {/* RIGHT SECTION */}
        <div className="flex justify-end w-full gap-4 items-center">
          <div className="hidden lg:flex gap-4 items-center">
            {/* regular navigation items pulled from Sanity's legacy field */}
            {navigationItems.map((item) => (
              <Link
                key={item._key}
                href={item.href || "#"}
                className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
              >
                {item.title}
              </Link>
            ))}

            {ctaButtons.map((button) => (
              <HeaderCTAButton
                key={button._key}
                {...button}
                locale={locale}
              />
            ))}
          </div>

          {/* Mobile Menu Trigger */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label={mobileMenuOpen ? (dictionary?.header?.closeMenu ?? "Close menu") : (dictionary?.header?.openMenu ?? "Open menu")}
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-xs">
              <nav className="flex flex-col space-y-4 mt-8">
                {/* include primary nav in mobile sheet as well */}
                {primaryNavigation.map((nav) => (
                  <Link
                    key={nav._key}
                    href={nav.href || "#"}
                    className="inline-block px-6 py-2 rounded-full text-base font-semibold text-gray-800 hover:bg-yellow-100 transition-all duration-150"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {nav.title}
                  </Link>
                ))}

                {navigationItems.map((item) => (
                  <Link
                    key={item._key}
                    href={item.href || "#"}
                    className="text-lg font-medium text-gray-700 hover:text-primary transition-colors"
                    onClick={() => setMobileMenuOpen(false)} // Close menu on click
                  >
                    {item.title}
                  </Link>
                ))}
                {ctaButtons.map((button) => (
                  <HeaderCTAButton
                    key={button._key}
                    {...button}
                    locale={locale}
                    className="w-full" // Make button full width in mobile menu
                  />
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* optional announcement area inserted between header row and navigation */}
      {/* {announcement.length > 0 && (
        <div className="w-full bg-yellow-100 py-2">
          <div className="container mx-auto flex justify-center gap-4">
            {announcement.map((item, idx) => (
              <a
                key={idx}
                href={item.href || "#"}
                className="block"
              >
                {item.image && item.image.asset?._ref && (
                  <img
                    src={urlFor(item.image.asset._ref).url()}
                    alt={item.image.alt || ""}
                    className="h-8 object-contain"
                  />
                )}
              </a>
            ))}
          </div>
        </div>
      )} */}

      {/* primary navigation bar – rendered as a separate strip below the top row */}
      {primaryNavigation.length > 0 && (
        <div className="bg-gray-50 border-t border-gray-200">
          <nav className="container mx-auto px-7 flex items-center gap-20 py-3">
            {primaryNavigation.map((nav) => (
              <div key={nav._key} className="relative group">
                <Link
                  href={nav.href || "#"}
                  className="text-sm uppercase tracking-wide font-medium text-gray-900 hover:text-yellow-600 transition-colors"
                >
                  {nav.title}
                </Link>

                {/* dropdown submenu if items exist */}
                {nav.items && nav.items.length > 0 && (
                  <div className="absolute left-0 top-full hidden group-hover:flex flex-col bg-white border border-gray-200 min-w-[220px]">
                    {nav.items.map((sub) => (
                      <Link
                        key={sub._key}
                        href={sub.href || "#"}
                        className="whitespace-nowrap px-6 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-yellow-600 transition-colors"
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
