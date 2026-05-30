'use client';

import { ChevronDown } from 'lucide-react';

interface FilterBarProps {
  year: string;
  season: string;
  years: number[];
  onYear: (v: string) => void;
  onSeason: (v: string) => void;
  searchValue?: string;
  onSearch?: (v: string) => void;
  searchPlaceholder?: string;
}

export default function FilterBar({
  year, season, years, onYear, onSeason,
  searchValue, onSearch, searchPlaceholder,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {onSearch !== undefined && (
        <div className="relative">
          <input
            type="text"
            value={searchValue}
            onChange={e => onSearch(e.target.value)}
            placeholder={searchPlaceholder || 'Search…'}
            className="input pl-9 w-64"
          />
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
        </div>
      )}
      <div className="relative">
        <select
          value={year}
          onChange={e => onYear(e.target.value)}
          className="select pr-8 pl-3 w-32 appearance-none"
        >
          <option value="">All Years</option>
          {years.map(y => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
      </div>
      <div className="relative">
        <select
          value={season}
          onChange={e => onSeason(e.target.value)}
          className="select pr-8 pl-3 w-32 appearance-none"
        >
          <option value="">All Seasons</option>
          <option value="WINTER">Өвөл (Winter)</option>
          <option value="SPRING">Хавар (Spring)</option>
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
}
