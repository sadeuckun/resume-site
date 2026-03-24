# Ozgecmis Sitesi

Next.js 15 ile yapilmis modern, minimal bir ozgecmis/CV websitesi. Tum icerik JSON dosyalarindan yonetilir -- veritabani gerekmez. Coklu dil destegi, karanlik/aydinlik mod ve her yere deploy edilebilir.

## Ozellikler

- **Veritabani Gerektirmez** -- Tum icerik JSON dosyalarinda saklanir, kolayca duzenlenebilir
- **Coklu Dil Destegi** -- Rota tabanli i18n (`/en`, `/tr`, vb.), istediginiz dili ekleyin
- **Karanlik / Aydinlik Mod** -- Sistem tercihini algilar, manuel gecis, FOUC onleme
- **SEO Optimizasyonu** -- JSON-LD yapisal veri, sitemap, robots.txt, Open Graph
- **Guvenlik** -- CSP, HSTS, X-Frame-Options, Permissions-Policy header'lari
- **Kurulum Sihirbazi** -- `/setup` adresinde interaktif ilk kurulum (sadece dev modunda)
- **Her Yere Deploy** -- Vercel, GitHub Pages, Docker, VPS
- **Tam Responsive** -- Mobil oncelikli tasarim, 680px merkezli icerik alani
- **Yazici Dostu** -- Temiz baski stilleri, otomatik eleman gizleme

## Teknoloji Yigini

| Teknoloji | Surum | Amac |
|-----------|-------|------|
| Next.js | 15.x | Framework (App Router) |
| React | 19.x | UI Kutuphanesi |
| Tailwind CSS | 4.x | Stilleme |
| TypeScript | 5.x | Tip Guvenligi |
| DM Sans | - | Ana Yazi Tipi |
| Geist Mono | - | Monospace Yazi Tipi |

## Hizli Baslangiç

### 1. Klonlama ve Kurulum

```bash
git clone https://github.com/sadeuckun/resume-site.git
cd resume-site
npm install
```

### 2. Yapilandirma

**Secenek A: Kurulum Sihirbazi (Onerilen)**

```bash
npm run dev
# http://localhost:3000/setup adresini acin
```

Adim adim sihirbazi takip ederek sitenizi yapilandirin. Gerekli tum dosyalar otomatik olusturulur.

**Secenek B: Manuel Yapilandirma**

1. Ortam dosyasini kopyalayin:

```bash
cp .env.example .env.local
```

2. `.env.local` dosyasini duzenleyin:

```
NEXT_PUBLIC_LANGUAGES=en,tr
NEXT_PUBLIC_DEFAULT_LANG=en
NEXT_PUBLIC_SITE_URL=https://alanadi.com
```

3. `data/site.config.json` dosyasini kisisel bilgilerinizle duzenleyin
4. Her dil icin `data/content/{dil}/` altindaki icerik dosyalarini duzenleyin
5. `data/i18n/{dil}.json` dosyalarindaki arayuz etiketlerini duzenleyin
6. Profil fotografinizi `public/images/profile.jpg` olarak yerlestirin

### 3. Calistirma

```bash
npm run dev
# http://localhost:3000 adresini acin
```

Detayli kurulum ve deploy adimlari (Vercel, GitHub Pages, Docker, VPS ve aaPanel dahil) icin su dosyalara bakabilirsiniz:

- `installation.md` (Ingilizce)
- `installation.tr.md` (Turkce)

## Yapilandirma

### Ortam Degiskenleri (`.env.local`)

| Degisken | Aciklama | Ornek |
|----------|----------|-------|
| `NEXT_PUBLIC_LANGUAGES` | Virgülle ayrilmis dil kodlari | `en,tr` |
| `NEXT_PUBLIC_DEFAULT_LANG` | Varsayilan dil | `en` |
| `NEXT_PUBLIC_SITE_URL` | Production URL (SEO icin) | `https://alanadi.com` |

### Site Yapilandirmasi (`data/site.config.json`)

```json
{
  "name": "Adiniz Soyadiniz",
  "title": "Unvaniniz",
  "email": "siz@ornek.com",
  "profileImage": "/images/profile.jpg",
  "defaultLanguage": "en",
  "availableLanguages": ["en", "tr"],
  "enabledSections": ["hero", "about", "experience", "education", "skills", "projects", "certifications", "contact"],
  "socialLinks": [
    { "platform": "github", "url": "https://github.com/kullaniciadi" }
  ]
}
```

## Setup Ekran Goruntuleri

### Kişisel Bilgiler

![Kisisel Bilgiler](screenshots/personal-info.png)

### Sosyal Linkler

![Sosyal Linkler](screenshots/socials.png)

### Diller ve CV Yükleme

![Diller](screenshots/langs.png)

### Tema

![Tema](screenshots/theme.png)

### Bölümler

![Bolumler](screenshots/sections.png)


### Icerik Dosyalari

Her dilin kendi icerik dizini vardir: `data/content/{dil}/`

| Dosya | Icerik |
|-------|--------|
| `hero.json` | Isim, unvan, CV butonu metni |
| `about.json` | Hakkimda/biyografi metni |
| `experience.json` | Is deneyimi ve projeler |
| `education.json` | Egitim gecmisi |
| `skills.json` | Yetenek kategorileri |
| `projects.json` | Kisisel projeler |
| `certifications.json` | Sertifikalar |
| `contact.json` | Footer/iletisim bolumu |

### Yeni Dil Ekleme

1. `.env.local` dosyasindaki `NEXT_PUBLIC_LANGUAGES`'a dil kodunu ekleyin
2. `data/site.config.json` dosyasindaki `availableLanguages`'a ekleyin
3. `data/content/{dil}/` dizinini tum bolum JSON dosyalariyla olusturun
4. `data/i18n/{dil}.json` dosyasini arayuz etiketleriyle olusturun

## Deploy

### Vercel (Onerilen)

```bash
npm i -g vercel
vercel
```

Veya GitHub deponuzu Vercel'e baglayarak otomatik deployment yapin.

### GitHub Pages

1. Repository ayarlarindan GitHub Pages'i etkinlestirin
2. Dahili GitHub Actions workflow'u (`.github/workflows/deploy-gh-pages.yml`) build ve deploy'u otomatik yapar
3. Ortam degiskenlerini GitHub repository variables olarak ayarlayin

### Docker

```bash
docker compose up -d
```

Veya manuel build:

```bash
docker build -t resume-site .
docker run -p 3000:3000 resume-site
```

### VPS / Self-Hosted

```bash
npm run build
npm start
```

## Proje Yapisi

```
src/
  app/
    [lang]/           # Dinamik dil rotalari
    setup/            # Kurulum sihirbazi (sadece dev modu)
    api/              # API rotalari (veri sunma, kurulum)
    layout.tsx        # Root layout (fontlar, tema scripti)
    globals.css       # Tailwind + tema CSS degiskenleri
    sitemap.ts        # Dinamik sitemap olusturma
    robots.ts         # Robots.txt olusturma
  components/
    sections/         # Sayfa bolumleri (Hero, About, vb.)
    ui/               # Tekrar kullanilabilir UI bilesenleri
    pdf/              # PDF olusturma
    seo/              # SEO bilesenleri (JSON-LD)
  lib/                # Yardimci fonksiyonlar (veri yukleme, i18n, tipler)
data/
  site.config.json    # Genel yapilandirma
  content/{dil}/      # Dil bazli icerik
  i18n/{dil}.json     # Dil bazli arayuz etiketleri
```

## Desteklenen Sosyal Platformlar

github, linkedin, medium, youtube, x, instagram, dribbble, behance, stackoverflow, devto, hashnode, codepen, gitlab, npm, website

## Lisans

MIT
