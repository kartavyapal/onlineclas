import React, { useState } from 'react';
import { Check, Share2, Upload } from 'lucide-react';
import { AppPage } from '../types/course';
import { getPublicShareOrigin } from '../utils/urlRouting';

import { buildAppPath } from '../utils/urlRouting';

interface TopBarProps {
  activePage: AppPage;
  onNavigatePage: (page: AppPage) => void;
  onOpenUpload: () => void;
  isTeacher?: boolean;
  liveCount?: number;
}

const BASE_NAV_ITEMS: Array<{ id: AppPage; label: string }> = [
  { id: 'courses', label: 'Courses' },
  { id: 'live', label: 'Live Classes' },
  { id: 'classroom', label: 'Classroom' },
  { id: 'completion', label: 'Daily Tests & Cert' },
  { id: 'profile', label: 'Profile & Emails' },
];

export const TopBar: React.FC<TopBarProps> = ({
  activePage,
  onNavigatePage,
  onOpenUpload,
  isTeacher = false,
  liveCount = 0,
}) => {
  const [copiedSiteUrl, setCopiedSiteUrl] = useState(false);

  const navItems = isTeacher
    ? [...BASE_NAV_ITEMS, { id: 'teacher' as AppPage, label: 'Teacher Console' }]
    : BASE_NAV_ITEMS;

  const handleCopyWebsiteUrl = async () => {
    const shareUrl = `${getPublicShareOrigin()}${buildAppPath({ page: activePage })}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedSiteUrl(true);
      setTimeout(() => setCopiedSiteUrl(false), 2500);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 no-print">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6">
        <a
          href="/courses"
          onClick={(e) => {
            e.preventDefault();
            onNavigatePage('courses');
          }}
          className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded"
        >
          Gyana Pulse
        </a>

        <nav
          aria-label="Primary Pages"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            const href = buildAppPath({ page: item.id });
            return (
              <a
                key={item.id}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded px-1 py-1 transition-colors ${
                  isActive
                    ? 'text-sky-700 font-semibold underline underline-offset-8 decoration-2'
                    : 'hover:text-slate-900 hover:underline underline-offset-4'
                }`}
              >
                <span>{item.label}</span>
                {item.id === 'live' && liveCount > 0 && (
                  <span
                    className="w-2 h-2 rounded-full bg-red-600"
                    title="Live session active"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyWebsiteUrl}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            title="Copy public website URL to share with students"
          >
            {copiedSiteUrl ? (
              <>
                <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span className="text-emerald-700">Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Share URL</span>
              </>
            )}
          </button>

          {isTeacher && (
            <button
              type="button"
              onClick={onOpenUpload}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 min-h-[40px]"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>Add Video</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile page navigation row */}
      <nav
        aria-label="Mobile Page Navigation"
        className="md:hidden border-t border-slate-200 px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium text-slate-600 bg-slate-50/70"
      >
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          const href = buildAppPath({ page: item.id });
          return (
            <a
              key={item.id}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage(item.id);
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer py-1 px-1.5 rounded ${
                isActive
                  ? 'text-sky-700 font-semibold underline underline-offset-4 decoration-2'
                  : 'hover:text-slate-900'
              }`}
            >
              <span>{item.label}</span>
              {item.id === 'live' && liveCount > 0 && (
                <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
              )}
            </a>
          );
        })}
      </nav>
    </header>
  );
};
