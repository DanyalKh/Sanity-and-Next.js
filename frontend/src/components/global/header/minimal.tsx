"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { useTheme } from "next-themes";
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
  featureBadges = [],
  locale: currentLocaleFromProps,
  dictionary
}: HeaderProps) {
  const locale = currentLocaleFromProps;
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const siteName = title;
  const headerClasses = createHeaderClassName("minimal", scrolled);

  return (
    <header className={headerClasses} style={{ backgroundColor: '#001F78' }}>
      {/* top row: logo + utilities (same as before) */}
      <div className="container px-4 md:px-2 mx-auto h-8 flex items-center justify-between">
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
                className="text-sm font-medium text-white hover:text-yellow-300 transition-colors"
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

      {/* Feature Badges Row */}
      {featureBadges && featureBadges.length > 0 && (
        <div className="w-full py-3" style={{ backgroundColor: '#001F78', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="container mx-auto px-4 md:px-6 flex flex-wrap justify-center md:justify-start items-center gap-6 md:gap-10">
            {featureBadges.map((badge, idx) => (
              badge.href ? (
                <a
                  key={badge._key || idx}
                  href={badge.href}
                  className="text-xs md:text-sm font-semibold text-white hover:text-yellow-300 dark:hover:text-yellow-400 transition-colors duration-200 flex items-center gap-2"
                >
                  {badge.text}
                </a>
              ) : (
                <div
                  key={badge._key || idx}
                  className="text-xs md:text-sm font-semibold text-white flex items-center gap-2"
                >
                  {badge.text}
                </div>
              )
            ))}
          </div>
        </div>
      )}

      {/* Announcement area: banner + phone + location */}
      {announcement.length > 0 && (
        <div className="w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
          <div className="container mx-auto px-4 md:px-11 flex flex-col md:flex-row justify-between items-center gap-8 py-3 md:py-6">

            {/* Left: Banner / Announcement Images */}
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-8">
              {announcement.map((item, idx) => 
                item.image && (
                  <a 
                    key={idx} 
                    href={item.href || "#"} 
                    className="group block transition-all duration-300 transform hover:scale-105"
                  >
                    <img
                      src={urlFor(item.image).url()}
                      alt={item.image.alt || ""}
                      className="h-14 md:h-16 object-contain group-hover:opacity-75 transition-all duration-300"
                    />
                  </a>
                )
              )}
            </div>

            {/* Right: phone + Locations */}
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 text-sm md:text-base">
              {announcement.map((item, idx) => {
                if (!item.phone && !item.locationLink) return null;
                return (
                  <div key={idx} className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
                    {item.phone && (
                      <a 
                        href={`tel:${item.phone}`} 
                        className="flex items-center gap-3 text-gray-900 dark:text-white font-bold hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors duration-300 group"
                      >
                        <span className="text-2xl group-hover:scale-125 transition-transform duration-300">☎</span>
                        <span className="tracking-wide">{item.phone}</span>
                      </a>
                    )}
                    {item.locationLink && (
                      <a 
                        href={item.locationLink} 
                        className="flex items-center gap-3 text-gray-900 dark:text-white font-bold hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors duration-300 group border-l border-yellow-500 pl-6 sm:pl-10"
                      >
                        <span className="text-2xl group-hover:scale-125 transition-transform duration-300">📍</span>
                        <span className="tracking-wide">Branches</span>
                      </a>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      )}

      {/* primary navigation bar – rendered as a separate strip below the top row */}
      {primaryNavigation.length > 0 && (
        <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          <nav className="container mx-auto px-7 flex items-center gap-20 py-3">
            {primaryNavigation.map((nav) => (
              <div key={nav._key} className="relative group">
                <Link
                  href={nav.href || "#"}
                  className="text-sm uppercase tracking-wide font-medium flex items-center gap-2 transition-colors"
                  style={{ color: mounted && theme === 'dark' ? '#FFFFFF' : '#001F78' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#FFD700'}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = mounted && theme === 'dark' ? '#FFFFFF' : '#001F78';
                  }}
                >
                  {nav.title}
                  {nav.items && nav.items.length > 0 && (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </Link>

                {/* dropdown submenu if items exist */}
                {nav.items && nav.items.length > 0 && (
                  <div className="absolute left-0 top-full hidden group-hover:flex flex-col bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 min-w-[220px]">
                    {nav.items.map((sub) => (
                      <Link
                        key={sub._key}
                        href={sub.href || "#"}
                        className="whitespace-nowrap px-6 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors"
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
