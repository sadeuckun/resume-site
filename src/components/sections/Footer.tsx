import type { ContactContent, SiteConfig } from "@/lib/types";
import { MailIcon, HeartIcon, HandshakeIcon } from "@/components/ui/Icons";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { toSafeExternalHref } from "@/lib/url";

interface FooterProps {
  content: ContactContent;
  config: SiteConfig;
}

export function Footer({ content, config }: FooterProps) {
  const linkedinLink = config.socialLinks.find(
    (l) => l.platform === "linkedin"
  );
  const safeEmail = config.email.trim();
  const hasSafeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safeEmail);
  const safeLinkedinHref = toSafeExternalHref(linkedinLink?.url);

  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="max-w-[680px] mx-auto px-5 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm font-semibold text-foreground inline-flex items-center gap-1.5">
            <HandshakeIcon />
            {" "}
            {content.heading}
          </p>
          <div className="flex items-center gap-3">
            {hasSafeEmail && (
              <a
                href={`mailto:${safeEmail}`}
                className="relative overflow-hidden inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-border rounded-md text-foreground hover:bg-secondary transition-colors"
              >
                <HeartIcon className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-foreground/[0.03] pointer-events-none" />
                <MailIcon />
                {content.emailLabel}
              </a>
            )}
            {linkedinLink && safeLinkedinHref && (
              <a
                href={safeLinkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:opacity-80 transition-opacity"
              >
                <SocialIcon platform="linkedin" size={14} />
                {content.linkedinLabel}
              </a>
            )}
          </div>
        </div>
        <p className="mt-8 text-[11px] text-muted-foreground/50">
          {content.copyright}
        </p>
      </div>
    </footer>
  );
}
