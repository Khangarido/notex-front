'use client';

import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  const isConn = message.toLowerCase().includes('fetch') ||
                 message.toLowerCase().includes('failed') ||
                 message.toLowerCase().includes('network') ||
                 message.toLowerCase().includes('load');

  return (
    <div className="rounded-2xl border border-red-200 dark:border-red-900/50
                    bg-red-50 dark:bg-red-950/20 p-4 flex items-start gap-3">
      <AlertTriangle className="w-5 h-5 text-red-500 dark:text-red-400 shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-red-700 dark:text-red-400">
          {isConn ? 'Серверт холбогдох боломжгүй' : 'Алдаа гарлаа'}
        </p>
        <p className="text-xs text-red-500 dark:text-red-500 mt-0.5 break-words">
          {isConn
            ? 'Spring Boot сервер 8080 порт дээр ажиллаж байгаа эсэхийг шалгана уу.'
            : message}
        </p>
        {isConn && (
          <div className="mt-3 rounded-xl bg-white dark:bg-surface border border-red-100 dark:border-red-900/30
                          p-3 font-mono text-xs text-gray-700 dark:text-gray-300 space-y-1">
            <p className="font-semibold text-gray-500 dark:text-gray-400 font-sans mb-1">
              Сервер эхлүүлэх:
            </p>
            <p><span className="text-accent">cd</span> notex_backend</p>
            <p><span className="text-accent">docker compose up</span>   # PostgreSQL + Spring Boot</p>
            <p className="text-gray-400 mt-1"># эсвэл Docker-гүйгээр:</p>
            <p><span className="text-accent">./mvnw spring-boot:run</span></p>
          </div>
        )}
      </div>
      {onRetry && (
        <button onClick={onRetry}
          className="btn-ghost shrink-0 flex items-center gap-1.5 text-red-600 dark:text-red-400
                     hover:bg-red-100 dark:hover:bg-red-950/30">
          <RefreshCw className="w-3.5 h-3.5" /> Дахин оролдох
        </button>
      )}
    </div>
  );
}
