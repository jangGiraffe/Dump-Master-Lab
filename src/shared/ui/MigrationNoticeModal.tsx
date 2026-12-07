import React from 'react';
import { ExternalLink, Megaphone, ArrowRight } from 'lucide-react';

const MIGRATION_URL = 'https://dummalab.com/';

export const MigrationNoticeModal: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="migration-notice-title"
    >
      <div className="relative w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-slate-700 overflow-hidden animate-slideUp">
        {/* Top Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500" />

        <div className="p-6 sm:p-7">
          {/* Icon & Badge */}
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
              <Megaphone className="w-6 h-6" />
            </div>
            <div>
              <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 mb-1">
                서비스 종료 및 이관 안내
              </span>
              <h2
                id="migration-notice-title"
                className="text-xl font-bold text-gray-900 dark:text-white leading-tight"
              >
                덤프마스터랩 웹으로 이전했습니다
              </h2>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3 text-sm text-gray-600 dark:text-slate-300 leading-relaxed mb-5">
            <p>
              기존 <strong className="text-gray-900 dark:text-white">덤프마스터랩</strong> 서비스는 종료되었으며,{' '}
              <strong className="text-blue-600 dark:text-blue-400">덤프마스터랩 웹</strong>으로 완전히 이관되었습니다.
            </p>
            <p>
              서비스 이용을 위해 아래 새 주소로 이동하여 이용해 주세요.
            </p>
          </div>

          {/* Target URL Box */}
          <a
            href={MIGRATION_URL}
            className="flex items-center justify-between gap-2 w-full px-4 py-3 mb-5 rounded-xl bg-gray-50 dark:bg-slate-900/70 border border-gray-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 transition-colors group"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 truncate">
              {MIGRATION_URL}
            </span>
            <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 shrink-0 transition-colors" />
          </a>

          {/* Primary Action */}
          <a
            href={MIGRATION_URL}
            className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl bg-primary hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-all"
          >
            <span>덤프마스터랩 웹으로 이동하기</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
