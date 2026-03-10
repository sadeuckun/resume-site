interface LangTabsProps {
  languages: string[];
  activeLang: string;
  onChange: (lang: string) => void;
}

export function LangTabs({ languages, activeLang, onChange }: LangTabsProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {languages.map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => onChange(lang)}
          className={`px-3 py-1.5 text-xs rounded-md border transition-colors ${
            activeLang === lang
              ? "bg-foreground text-background border-foreground"
              : "bg-background text-foreground border-border hover:bg-secondary"
          }`}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

