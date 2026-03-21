import type { FormData, SocialLink } from "../types";
import { DynamicList } from "../components/DynamicList";
import { getSetupLabels, type SetupUiLang } from "../i18n";

interface SocialLinksStepProps {
  data: FormData;
  onChange: (partial: Partial<FormData>) => void;
  platforms: string[];
  uiLang: SetupUiLang;
}

const createId = () =>
  `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

export function SocialLinksStep({
  data,
  onChange,
  platforms,
  uiLang,
}: SocialLinksStepProps) {
  const labels = getSetupLabels(uiLang).socialLinks;
  const updateLinks = (links: SocialLink[]) => onChange({ socialLinks: links });

  return (
    <DynamicList<SocialLink>
      sortable
      items={data.socialLinks}
      onChange={updateLinks}
      createItem={() => ({ id: createId(), platform: "github", url: "" })}
      addLabel={labels.addSocialLink}
      renderItem={({ item, index, updateItem, remove, dragHandleProps }) => (
        <div key={item.id || `${item.platform}-${index}`} className="flex items-center gap-2">
          <button
            type="button"
            {...dragHandleProps}
            className="flex h-8 w-6 items-center justify-center rounded-md border border-border bg-background text-[10px] text-muted-foreground cursor-grab active:cursor-grabbing"
            aria-label="Reorder social link"
          >
            ☰
          </button>
          <select
            value={item.platform}
            onChange={(e) => updateItem({ platform: e.target.value })}
            className="px-2 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
          >
            {platforms.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <input
            type="url"
            value={item.url}
            onChange={(e) => updateItem({ url: e.target.value })}
            placeholder={labels.urlPlaceholder}
            className="flex-1 px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
          <button
            type="button"
            onClick={remove}
            className="px-2 py-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            ✕
          </button>
        </div>
      )}
    />
  );
}
