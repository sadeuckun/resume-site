"use client";

import { useRouter } from "next/navigation";

interface LanguageSwitcherProps {
  currentLang: string;
  languages: string[];
}

export function LanguageSwitcher({
  currentLang,
  languages,
}: LanguageSwitcherProps) {
  const router = useRouter();
  const uniqueLangs = Array.from(new Set(languages)).filter(Boolean);

  if (uniqueLangs.length <= 1) return null;

  const handleChange = (value: string) => {
    if (!value || value === currentLang) return;
    router.push(`/${value}`);
  };

  return (
    <div className="no-print inline-flex items-center rounded-md border border-border bg-background px-2 py-1.5 text-xs shadow-sm">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="text-muted-foreground mr-1.5"
      >
        <path
          fill="currentColor"
          d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm6.93 9h-2.078a15.66 15.66 0 0 0-1.362-5.023A8.024 8.024 0 0 1 18.93 11zM12 4c.884 0 2.342 1.77 3.038 5H8.962C9.658 5.77 11.116 4 12 4zM8.145 5.977A15.66 15.66 0 0 0 6.148 11H4.07a8.024 8.024 0 0 1 4.075-5.023zM4.07 13h2.078a15.66 15.66 0 0 0 1.997 5.023A8.024 8.024 0 0 1 4.07 13zm3.25 0h9.36C16.342 16.23 14.884 18 14 18h-4c-.884 0-2.342-1.77-2.68-5zM14.962 18.023A15.66 15.66 0 0 0 16.95 13h2.078a8.024 8.024 0 0 1-4.066 5.023z"
        />
      </svg>
      <select
        aria-label="Change language"
        className="bg-transparent text-xs text-foreground focus:outline-none cursor-pointer"
        value={currentLang}
        onChange={(e) => handleChange(e.target.value)}
      >
        {uniqueLangs.map((lang) => (
          <option key={lang} value={lang}>
            {lang.toUpperCase()}
          </option>
        ))}
      </select>
    </div>
  );
}

