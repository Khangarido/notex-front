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
    <div className="rounded-2xl border border-red-200 bg-red-50 p-4 flex items-start gap-3">
      <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-red-700">
          {isConn ? 'Cannot reach backend' : 'Something went wrong'}
        </p>
        <p className="text-xs text-red-500 mt-0.5 break-words">
          {isConn
            ? 'Make sure the Spring Boot server is running on port 8080. See instructions below.'
            : message}
        </p>
        {isConn && (
          <div className="mt-3 rounded-xl bg-white border border-red-100 p-3 font-mono text-xs text-gray-700 space-y-1">
            <p className="font-semibold text-gray-500 font-sans mb-1">Start the backend:</p>
            <p><span className="text-accent">cd</span> notex_backend</p>
            <p><span className="text-accent">docker compose up</span>   # starts PostgreSQL + Spring Boot</p>
            <p className="text-gray-400 mt-1"># or without Docker:</p>
            <p><span className="text-accent">./mvnw spring-boot:run</span></p>
          </div>
        )}
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="btn-ghost shrink-0 flex items-center gap-1.5 text-red-600 hover:bg-red-100"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Retry
        </button>
      )}
    </div>
  );
}
