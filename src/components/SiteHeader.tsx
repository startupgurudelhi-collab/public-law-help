import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronRight, Menu, X, Mail } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { PageRoute, PRACTICE_AREAS, SECTORS } from '../data/legalData';

interface SiteHeaderProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const INSIGHT_CATEGORIES = [
  { label: 'All Legal Insights', category: undefined },
  { label: 'Citizen Rights', category: 'Citizen Rights' },
  { label: 'Civil & Property', category: 'Civil & Property' },
  { label: 'Business Compliance', category: 'Business Compliance' },
  { label: 'Criminal Procedure', category: 'Criminal Procedure' },
] as const;

export const SiteHeader: React.FC<SiteHeaderProps> = ({ route, onNavigate }) => {
  const [openMenu, setOpenMenu] = useState<'practice' | 'sectors' | 'insights' | null>(null);
  const [hoveredPracticeSlug, setHoveredPracticeSlug] = useState<string>(PRACTICE_AREAS[0].slug);
  const [hoveredSectorSlug, setHoveredSectorSlug] = useState<string>(SECTORS[0].slug);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<'practice' | 'sectors' | 'insights' | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleEnterMenu = (menu: 'practice' | 'sectors' | 'insights') => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenMenu(menu);
  };

  const handleLeaveMenu = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  const navigateAndClose = (nextRoute: PageRoute) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigate(nextRoute);
  };

  const leftPracticeAreas = PRACTICE_AREAS.filter((p) => p.column === 'left');
  const rightPracticeAreas = PRACTICE_AREAS.filter((p) => p.column === 'right');
  const activeHoveredPractice =
    PRACTICE_AREAS.find((p) => p.slug === hoveredPracticeSlug) || PRACTICE_AREAS[0];
  const activeHoveredSector =
    SECTORS.find((s) => s.slug === hoveredSectorSlug) || SECTORS[0];

  const isNavActive = (key: PageRoute['page']) => route.page === key;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-white border-b border-[#E8E9E6] shadow-[0_1px_8px_rgba(21,59,67,0.04)]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-8">
          {/* Zone 1: Prominent Left Branding */}
          <BrandLogo onClick={() => navigateAndClose({ page: 'home' })} />

          {/* Zone 2: Six-Item Navigation */}
          <nav
            className="hidden lg:flex items-center gap-7 text-[15px] font-medium"
            aria-label="Primary Navigation"
          >
            {/* 1. Home */}
            <button
              type="button"
              onClick={() => navigateAndClose({ page: 'home' })}
              className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58A4A] ${
                isNavActive('home')
                  ? 'text-[#153B43] font-semibold'
                  : 'text-[#263238] hover:text-[#153B43]'
              }`}
            >
              Home
              {isNavActive('home') && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#B58A4A]" />
              )}
            </button>

            {/* 2. About */}
            <button
              type="button"
              onClick={() => navigateAndClose({ page: 'about' })}
              className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58A4A] ${
                isNavActive('about')
                  ? 'text-[#153B43] font-semibold'
                  : 'text-[#263238] hover:text-[#153B43]'
              }`}
            >
              About
              {isNavActive('about') && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#B58A4A]" />
              )}
            </button>

            {/* 3. Practice Areas Mega-Menu */}
            <div
              className="relative"
              onMouseEnter={() => handleEnterMenu('practice')}
              onMouseLeave={handleLeaveMenu}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu((prev) => (prev === 'practice' ? null : 'practice'))
                }
                aria-expanded={openMenu === 'practice'}
                className={`relative flex items-center gap-1.5 py-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58A4A] ${
                  isNavActive('practice-areas') || openMenu === 'practice'
                    ? 'text-[#153B43] font-semibold'
                    : 'text-[#263238] hover:text-[#153B43]'
                }`}
              >
                <span>Practice Areas</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openMenu === 'practice' ? 'rotate-180 text-[#B58A4A]' : ''
                  }`}
                />
                {(isNavActive('practice-areas') || openMenu === 'practice') && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#B58A4A]" />
                )}
              </button>

              {openMenu === 'practice' && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[800px] z-50"
                  role="menu"
                  aria-label="Practice Areas Mega Menu"
                >
                  <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_16px_40px_rgba(21,59,67,0.12)] overflow-hidden grid grid-cols-12">
                    <div className="col-span-8 p-6 grid grid-cols-2 gap-x-8">
                      <div className="divide-y divide-[#E8E9E6]">
                        {leftPracticeAreas.map((area) => {
                          const isSelected =
                            route.page === 'practice-areas' && route.slug === area.slug;
                          const isFocused = hoveredPracticeSlug === area.slug;
                          return (
                            <button
                              key={area.slug}
                              type="button"
                              onMouseEnter={() => setHoveredPracticeSlug(area.slug)}
                              onFocus={() => setHoveredPracticeSlug(area.slug)}
                              onClick={() =>
                                navigateAndClose({ page: 'practice-areas', slug: area.slug })
                              }
                              className={`w-full py-3.5 flex items-center justify-between gap-2 text-left text-[14.5px] transition-colors cursor-pointer ${
                                isSelected || isFocused
                                  ? 'text-[#153B43] font-semibold'
                                  : 'text-[#263238] hover:text-[#153B43]'
                              }`}
                            >
                              <span className="flex items-center gap-2">
                                <span className="font-mono tabular-nums text-[11px] text-[#B58A4A]">
                                  {area.indexNumber}
                                </span>
                                <span>{area.fullTitle}</span>
                              </span>
                              <ChevronRight
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  isFocused ? 'text-[#B58A4A]' : 'text-neutral-400'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>

                      <div className="divide-y divide-[#E8E9E6]">
                        {rightPracticeAreas.map((area) => {
                          const isSelected =
                            route.page === 'practice-areas' && route.slug === area.slug;
                          const isFocused = hoveredPracticeSlug === area.slug;
                          return (
                            <button
                              key={area.slug}
                              type="button"
                              onMouseEnter={() => setHoveredPracticeSlug(area.slug)}
                              onFocus={() => setHoveredPracticeSlug(area.slug)}
                              onClick={() =>
                                navigateAndClose({ page: 'practice-areas', slug: area.slug })
                              }
                              className={`w-full py-3.5 flex items-center justify-between gap-2 text-left text-[14.5px] transition-colors cursor-pointer ${
                                isSelected || isFocused
                                  ? 'text-[#153B43] font-semibold'
                                  : 'text-[#263238] hover:text-[#153B43]'
                              }`}
                            >
                              <span className="flex items-center gap-2">
                                <span className="font-mono tabular-nums text-[11px] text-[#B58A4A]">
                                  {area.indexNumber}
                                </span>
                                <span>{area.fullTitle}</span>
                              </span>
                              <ChevronRight
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  isFocused ? 'text-[#B58A4A]' : 'text-neutral-400'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>

                      <div className="col-span-2 pt-4 mt-2 border-t border-[#E8E9E6] flex items-center justify-between">
                        <span className="text-xs text-[#263238]/70">
                          Central Directory of Indian Legal Subjects
                        </span>
                        <button
                          type="button"
                          onClick={() => navigateAndClose({ page: 'practice-areas' })}
                          className="text-xs font-semibold text-[#153B43] hover:text-[#B58A4A] transition-colors cursor-pointer"
                        >
                          View All Practice Areas →
                        </button>
                      </div>
                    </div>

                    {/* Warm Ivory Sub-Topic Focus Panel */}
                    <div className="col-span-4 bg-[#F5F2E9] p-6 border-l border-[#E8E9E6] flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-semibold text-[#B58A4A] mb-1.5">
                          Subject Focus · {activeHoveredPractice.indexNumber}
                        </p>
                        <h4 className="font-serif text-base font-semibold text-[#153B43] mb-3.5">
                          {activeHoveredPractice.fullTitle}
                        </h4>
                        <ul className="space-y-2.5">
                          {activeHoveredPractice.subTopics.map((topic) => (
                            <li key={topic}>
                              <button
                                type="button"
                                onClick={() =>
                                  navigateAndClose({
                                    page: 'practice-areas',
                                    slug: activeHoveredPractice.slug,
                                  })
                                }
                                className="text-left text-[13px] text-[#263238] hover:text-[#153B43] transition-colors cursor-pointer flex items-start gap-2"
                              >
                                <span className="text-[#B58A4A] font-semibold">·</span>
                                <span>{topic}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          navigateAndClose({
                            page: 'practice-areas',
                            slug: activeHoveredPractice.slug,
                          })
                        }
                        className="mt-5 inline-flex items-center justify-center w-full rounded-md py-2.5 px-4 bg-[#153B43] text-[#F5F2E9] text-xs font-semibold hover:bg-[#0E292F] transition-colors cursor-pointer"
                      >
                        Explore Subject Guide
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Sectors Mega-Menu (Separate from Practice Areas) */}
            <div
              className="relative"
              onMouseEnter={() => handleEnterMenu('sectors')}
              onMouseLeave={handleLeaveMenu}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu((prev) => (prev === 'sectors' ? null : 'sectors'))
                }
                aria-expanded={openMenu === 'sectors'}
                className={`relative flex items-center gap-1.5 py-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58A4A] ${
                  isNavActive('sectors') || openMenu === 'sectors'
                    ? 'text-[#153B43] font-semibold'
                    : 'text-[#263238] hover:text-[#153B43]'
                }`}
              >
                <span>Sectors</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openMenu === 'sectors' ? 'rotate-180 text-[#B58A4A]' : ''
                  }`}
                />
                {(isNavActive('sectors') || openMenu === 'sectors') && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#B58A4A]" />
                )}
              </button>

              {openMenu === 'sectors' && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[660px] z-50"
                  role="menu"
                  aria-label="Sectors Mega Menu"
                >
                  <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_16px_40px_rgba(21,59,67,0.12)] overflow-hidden grid grid-cols-12">
                    <div className="col-span-6 p-5 flex flex-col justify-between">
                      <div className="divide-y divide-[#E8E9E6]">
                        {SECTORS.map((sector) => {
                          const isActiveSector =
                            route.page === 'sectors' && route.slug === sector.slug;
                          const isFocused = hoveredSectorSlug === sector.slug;
                          return (
                            <button
                              key={sector.slug}
                              type="button"
                              onMouseEnter={() => setHoveredSectorSlug(sector.slug)}
                              onFocus={() => setHoveredSectorSlug(sector.slug)}
                              onClick={() =>
                                navigateAndClose({ page: 'sectors', slug: sector.slug })
                              }
                              className={`w-full py-3 flex items-center justify-between gap-2 text-left text-[14.5px] transition-colors cursor-pointer ${
                                isActiveSector || isFocused
                                  ? 'text-[#153B43] font-semibold'
                                  : 'text-[#263238] hover:text-[#153B43]'
                              }`}
                            >
                              <span>{sector.title}</span>
                              <ChevronRight
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  isFocused ? 'text-[#B58A4A]' : 'text-neutral-400'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>

                      <div className="pt-3 mt-2 border-t border-[#E8E9E6]">
                        <button
                          type="button"
                          onClick={() => navigateAndClose({ page: 'sectors' })}
                          className="text-xs font-semibold text-[#153B43] hover:text-[#B58A4A] transition-colors cursor-pointer"
                        >
                          All Sectors Overview →
                        </button>
                      </div>
                    </div>

                    {/* Warm Ivory Sector Regulatory Preview */}
                    <div className="col-span-6 bg-[#F5F2E9] p-6 border-l border-[#E8E9E6] flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-semibold text-[#B58A4A] mb-1.5">
                          Regulatory Focus
                        </p>
                        <h4 className="font-serif text-base font-semibold text-[#153B43] mb-2">
                          {activeHoveredSector.title}
                        </h4>
                        <p className="text-xs text-[#263238]/80 leading-relaxed mb-4">
                          {activeHoveredSector.tagline}
                        </p>
                        <ul className="space-y-2">
                          {activeHoveredSector.regulatoryFocus.slice(0, 3).map((item) => (
                            <li
                              key={item}
                              className="text-[12.5px] text-[#263238] flex items-start gap-2"
                            >
                              <span className="text-[#B58A4A] font-semibold">·</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 pt-3 border-t border-[#E8E9E6] flex items-center justify-between">
                        <span className="text-[11px] text-[#263238]/70">
                          {activeHoveredSector.keyStatutes[0]}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            navigateAndClose({
                              page: 'sectors',
                              slug: activeHoveredSector.slug,
                            })
                          }
                          className="rounded-md bg-[#153B43] px-3.5 py-2 text-xs font-semibold text-[#F5F2E9] hover:bg-[#0E292F] transition-colors cursor-pointer"
                        >
                          View Sector
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 5. Insights Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleEnterMenu('insights')}
              onMouseLeave={handleLeaveMenu}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu((prev) => (prev === 'insights' ? null : 'insights'))
                }
                aria-expanded={openMenu === 'insights'}
                className={`relative flex items-center gap-1.5 py-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58A4A] ${
                  isNavActive('insights') || openMenu === 'insights'
                    ? 'text-[#153B43] font-semibold'
                    : 'text-[#263238] hover:text-[#153B43]'
                }`}
              >
                <span>Insights</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openMenu === 'insights' ? 'rotate-180 text-[#B58A4A]' : ''
                  }`}
                />
                {(isNavActive('insights') || openMenu === 'insights') && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#B58A4A]" />
                )}
              </button>

              {openMenu === 'insights' && (
                <div
                  className="absolute left-0 top-full pt-2.5 w-[250px] z-50"
                  role="menu"
                  aria-label="Insights Menu"
                >
                  <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_16px_40px_rgba(21,59,67,0.12)] py-2 px-5 divide-y divide-[#E8E9E6]">
                    {INSIGHT_CATEGORIES.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() =>
                          navigateAndClose({ page: 'insights', category: item.category })
                        }
                        className="w-full py-3.5 text-left text-[14.5px] text-[#263238] hover:text-[#153B43] hover:font-medium transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 6. Contact */}
            <button
              type="button"
              onClick={() => navigateAndClose({ page: 'contact' })}
              className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58A4A] ${
                isNavActive('contact')
                  ? 'text-[#153B43] font-semibold'
                  : 'text-[#263238] hover:text-[#153B43]'
              }`}
            >
              Contact
              {isNavActive('contact') && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#B58A4A]" />
              )}
            </button>
          </nav>

          {/* Zone 3: Chambers Inquiry Action + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateAndClose({ page: 'contact' })}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#153B43] border border-[#B58A4A]/50 px-5 py-2.5 text-sm font-semibold text-[#F5F2E9] hover:bg-[#0E292F] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B58A4A]"
            >
              <Mail className="h-4 w-4 text-[#B58A4A] shrink-0" />
              <span>Chambers Inquiry</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E8E9E6] text-[#153B43] hover:border-[#B58A4A] transition-colors cursor-pointer"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E8E9E6] bg-white max-h-[82vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            <button
              type="button"
              onClick={() => navigateAndClose({ page: 'home' })}
              className={`w-full min-h-[44px] px-3 py-2.5 text-left text-base font-medium flex items-center justify-between ${
                isNavActive('home') ? 'text-[#153B43] font-semibold' : 'text-[#263238]'
              }`}
            >
              <span>Home</span>
            </button>

            <button
              type="button"
              onClick={() => navigateAndClose({ page: 'about' })}
              className={`w-full min-h-[44px] px-3 py-2.5 text-left text-base font-medium flex items-center justify-between ${
                isNavActive('about') ? 'text-[#153B43] font-semibold' : 'text-[#263238]'
              }`}
            >
              <span>About</span>
            </button>

            {/* Mobile Practice Areas Accordion */}
            <div className="border-t border-[#E8E9E6] pt-1">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) => (prev === 'practice' ? null : 'practice'))
                }
                className={`w-full min-h-[44px] px-3 py-2.5 text-left text-base font-medium flex items-center justify-between ${
                  isNavActive('practice-areas')
                    ? 'text-[#153B43] font-semibold'
                    : 'text-[#263238]'
                }`}
              >
                <span>Practice Areas</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileSection === 'practice' ? 'rotate-180 text-[#B58A4A]' : ''
                  }`}
                />
              </button>
              {mobileSection === 'practice' && (
                <div className="pl-4 pb-2 space-y-1">
                  <button
                    type="button"
                    onClick={() => navigateAndClose({ page: 'practice-areas' })}
                    className="w-full min-h-[40px] px-3 py-2 text-left text-sm font-semibold text-[#153B43]"
                  >
                    All Practice Areas
                  </button>
                  {PRACTICE_AREAS.map((area) => (
                    <button
                      key={area.slug}
                      type="button"
                      onClick={() =>
                        navigateAndClose({ page: 'practice-areas', slug: area.slug })
                      }
                      className="w-full min-h-[40px] px-3 py-2 text-left text-sm text-[#263238] hover:text-[#153B43]"
                    >
                      {area.fullTitle}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Sectors Accordion */}
            <div className="border-t border-[#E8E9E6] pt-1">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) => (prev === 'sectors' ? null : 'sectors'))
                }
                className={`w-full min-h-[44px] px-3 py-2.5 text-left text-base font-medium flex items-center justify-between ${
                  isNavActive('sectors') ? 'text-[#153B43] font-semibold' : 'text-[#263238]'
                }`}
              >
                <span>Sectors</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileSection === 'sectors' ? 'rotate-180 text-[#B58A4A]' : ''
                  }`}
                />
              </button>
              {mobileSection === 'sectors' && (
                <div className="pl-4 pb-2 space-y-1">
                  <button
                    type="button"
                    onClick={() => navigateAndClose({ page: 'sectors' })}
                    className="w-full min-h-[40px] px-3 py-2 text-left text-sm font-semibold text-[#153B43]"
                  >
                    All Sectors
                  </button>
                  {SECTORS.map((sector) => (
                    <button
                      key={sector.slug}
                      type="button"
                      onClick={() => navigateAndClose({ page: 'sectors', slug: sector.slug })}
                      className="w-full min-h-[40px] px-3 py-2 text-left text-sm text-[#263238] hover:text-[#153B43]"
                    >
                      {sector.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Insights Accordion */}
            <div className="border-t border-[#E8E9E6] pt-1">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) => (prev === 'insights' ? null : 'insights'))
                }
                className={`w-full min-h-[44px] px-3 py-2.5 text-left text-base font-medium flex items-center justify-between ${
                  isNavActive('insights') ? 'text-[#153B43] font-semibold' : 'text-[#263238]'
                }`}
              >
                <span>Insights</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileSection === 'insights' ? 'rotate-180 text-[#B58A4A]' : ''
                  }`}
                />
              </button>
              {mobileSection === 'insights' && (
                <div className="pl-4 pb-2 space-y-1">
                  {INSIGHT_CATEGORIES.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() =>
                        navigateAndClose({ page: 'insights', category: item.category })
                      }
                      className="w-full min-h-[40px] px-3 py-2 text-left text-sm text-[#263238] hover:text-[#153B43]"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-[#E8E9E6] pt-1">
              <button
                type="button"
                onClick={() => navigateAndClose({ page: 'contact' })}
                className={`w-full min-h-[44px] px-3 py-2.5 text-left text-base font-medium flex items-center justify-between ${
                  isNavActive('contact') ? 'text-[#153B43] font-semibold' : 'text-[#263238]'
                }`}
              >
                <span>Contact</span>
              </button>
            </div>

            <div className="pt-3">
              <button
                type="button"
                onClick={() => navigateAndClose({ page: 'contact' })}
                className="w-full min-h-[44px] rounded-lg bg-[#153B43] px-5 py-3 text-sm font-semibold text-[#F5F2E9] hover:bg-[#0E292F] transition-colors"
              >
                Chambers Inquiry
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
