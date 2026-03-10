## Kurulum Rehberi (Türkçe)

Bu rehber, **hiç yazılım bilmeyen** kişiler için yazıldı. Adımları yavaşça ve sırayla takip et. Kodu anlamana gerek yok.

---

### 1. Bu proje nedir?

- **Ne işe yarar**: Kişisel özgeçmiş/CV siteniz.
- **Veriyi nasıl saklar**: İsim, e‑posta, deneyim vb. bilgiler `data/` klasöründeki basit JSON dosyalarında tutulur.
- **Veritabanı yok**: MySQL, PostgreSQL vb. kurmana gerek yok.
- **Nerede çalışır**: Kendi bilgisayarında, VPS üzerinde, aaPanel ile, Vercel’de, GitHub Pages’de veya Docker içinde çalışabilir.

---

### 2. Gerekli programlar

Aşağıdakilere ihtiyacın var:

- **Windows, macOS veya Linux** bir bilgisayar
- **Node.js 22** (içinde npm de geliyor)
- **Git** (zorunlu değil ama önerilir)

Node.js sürümünü kontrol etmek için terminalde:

```bash
node -v
```

Eğer `v22.x.x` benzeri bir şey görürsen sorun yok.

---

### 3. Projeyi indirmek

Terminal (Komut İstemi, PowerShell, macOS Terminal vb.) aç ve şu komutları çalıştır:

```bash
git clone https://github.com/sadeuckun/resume-site.git
cd resume-site
npm install
```

Bunlar:

- Projeyi `resume-site` klasörüne indirir.
- Gerekli tüm JavaScript paketlerini kurar.

---

### 4. Veri mantığı (`data-example/` ve `data/`)

- **`data-example/`**: İçinde **örnek ve güvenli veriler** bulunur (fake isim, örnek metinler). Bu klasör açık kaynak depo ile birlikte gelir.
- **`data/`**: **Gerçek kişisel verilerin** tutulduğu klasördür. Bu klasör **git tarafından yok sayılır** ve GitHub’a **asla** gönderilmez.

Projeyi ilk kez çalıştırdığında:

- Küçük bir script (`npm run init-data`) `data/site.config.json` dosyası var mı diye kontrol eder.
- Eğer **yoksa**, `data-example/` içeriğini `data/` klasörüne kopyalar.
- Artık kişisel verilerin sadece `data/` içinde yaşar, `data-example/` değişmeden kalır.

`data/` klasörünü **elle oluşturman gerekmez**. Otomatik oluşur.

---

### 5. Hızlı local kurulum (önerilen, setup sihirbazı ile)

#### Adım 1: Geliştirme sunucusunu başlat

Proje klasöründe:

```bash
npm run dev
```

Bu komut:

- `data/` klasörünün var olduğundan emin olur (`data-example/` üzerinden).
- Siteyi `http://localhost:3000` adresinde ayağa kaldırır.

#### Adım 2: Kurulum sihirbazını aç

Tarayıcıdan şu adrese git:

- `http://localhost:3000/setup`

Karşına birkaç adımlı bir **kurulum sihirbazı** çıkar. Adımlar genel olarak:

1. **Kişisel bilgiler**: İsim, unvan, e‑posta, profil fotoğrafı, favicon.
2. **Sosyal linkler**: GitHub, LinkedIn vb.
3. **Diller**: Site hangi dilleri desteklesin (ör. `en` ve `tr`), varsayılan dil hangisi olsun.
4. **Tema**: Açık ve koyu renk paletlerini seç.
5. **Bölümler**: Hangi bölümlerin (about, experience, education, skills, projects, certifications, contact) gösterileceğini seç.
6. **Bölüm içerikleri**: Her bölüm için, her dilde içerik düzenle (metin, liste vb.).
7. **Gözden geçir ve kaydet**: Son kontrol ve kaydetme.

Kaydettiğinde sihirbaz aşağıdaki dosyaları oluşturur/günceller:

- `data/site.config.json`
- `data/content/{dil}/*.json`
- `data/i18n/{dil}.json`
- `.env.local`
- `public/images/profile.*` (profil fotoğrafı)
- `public/favicon.*` (favicon)
- `public/cv/cv-*.pdf` (her dil için CV dosyaları)
- `.installed` (kurulum işaret dosyası)

Sonrasında şu adresleri açabilirsin:

- `http://localhost:3000`
- veya `http://localhost:3000/en` ve `http://localhost:3000/tr`

Artık özgeçmiş siten local’de hazır.

---

### 6. Manuel yapılandırma (sihirbaz kullanamıyorsan)

Sadece `/setup` sayfasını kullanamıyorsan bu bölümü tercih et.

#### 6.1. `.env.local` dosyasını oluştur

Örnek dosyayı kopyala:

```bash
cp .env.example .env.local
```

`.env.local` dosyasını aç ve şu değerleri düzenle:

```text
NEXT_PUBLIC_LANGUAGES=en,tr
NEXT_PUBLIC_DEFAULT_LANG=en
NEXT_PUBLIC_SITE_URL=https://alanadi.com
NEXT_PUBLIC_GA_ID=
```

- `NEXT_PUBLIC_LANGUAGES`: Virgülle ayrılmış dil kodları (örneğin `en,tr`).
- `NEXT_PUBLIC_DEFAULT_LANG`: Bu dillerden biri, varsayılan dil.
- `NEXT_PUBLIC_SITE_URL`: Production ortamında sitenin gerçek adresi (SEO için).
- `NEXT_PUBLIC_GA_ID`: İsteğe bağlı Google Analytics kimliği.

#### 6.2. `data/site.config.json` dosyasını düzenle

`data/site.config.json` genel ayarları tutar.

Önemli alanlar:

- `name`: Ad Soyad.
- `title`: Unvan (örneğin `Software Developer`).
- `email`: İletişim e‑postan.
- `profileImage`: `public/images` altında profil görselinin yolu.
- `defaultLanguage` ve `availableLanguages`: Dil ayarları.
- `enabledSections`: Hangi bölümlerin görünür olduğu.
- `socialLinks`: Sosyal platform ve link listesi.

#### 6.3. İçerik dosyalarını düzenle

Her dil için bir klasör var (örneğin `en` ve `tr`):

- `data/content/en/`
- `data/content/tr/`

Bu klasörlerde:

- `hero.json` – sayfanın en üst kısmı (isim, unvan, CV butonu)
- `about.json` – hakkımda/biyografi
- `experience.json` – iş deneyimleri
- `education.json` – eğitim geçmişi
- `skills.json` – yetenek kategorileri
- `projects.json` – projeler
- `certifications.json` – sertifikalar
- `contact.json` – alt kısım/iletişim bölümü

İstediğin metinleri bir metin editörü ile bu dosyalardan değiştirebilirsin.

#### 6.4. Arayüz etiketlerini düzenle

Her dil için:

- `data/i18n/en.json`
- `data/i18n/tr.json`

Bu dosyalarda `about`, `experience`, `downloadCv`, `toggleTheme` gibi etiketler var. Dilediğin gibi çevirebilir ve güncelleyebilirsin.

---

### 7. Local production çalıştırma

Bilgisayarında **production build** almak için:

```bash
npm run build
npm start
```

Bu komutlar:

- `data/` klasörünün varlığını garantiler (`init-data` otomatik çalışır).
- Siteyi optimize eder.
- 3000 portunda production modda başlatır.

Tarayıcıdan `http://localhost:3000` adresine gidebilirsin.

---

### 8. Vercel’e deploy (önerilen)

Vercel, Next.js projeleri için tasarlanmış bir hosting platformudur.

Özet adımlar:

1. Projeni GitHub’a gönder (örneğin `github.com/sadeuckun/resume-site`).
2. Vercel hesabı aç ve **New Project** butonuna tıkla.
3. GitHub deposunu seç.
4. **Environment Variables** kısmına aşağıdaki değişkenleri ekle:
   - `NEXT_PUBLIC_LANGUAGES`
   - `NEXT_PUBLIC_DEFAULT_LANG`
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_GA_ID` (opsiyonel)
5. Deploy et.

Notlar:

- `/setup` sadece **development modunda** çalışır. Vercel üzerinde görünmemesi normaldir.
- Production’daki `data/` dosyalarının, build öncesinde local ortamda oluşturulup commit dışı saklanması ve gerekli olduğunda sunucuya taşınması tavsiye edilir.

---

### 9. GitHub Pages’e deploy

GitHub Pages statik dosyaları barındırır. Bu proje, **Next.js static export** ve GitHub Actions ile bu çıktıları üretir.

Adımlar:

1. Depo ayarlarından **GitHub Pages**’i etkinleştir (örneğin kaynağı GitHub Actions yap).
2. **Settings → Secrets and variables → Actions → Variables** bölümünden şu değişkenleri ekle:
   - `NEXT_PUBLIC_LANGUAGES`
   - `NEXT_PUBLIC_DEFAULT_LANG`
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_GA_ID` (opsiyonel)
3. Değişiklikleri `main` dalına push et.

`.github/workflows/deploy-gh-pages.yml` dosyası:

- Bağımlılıkları kurar.
- `npm run init-data` çalıştırarak `data/` klasörünün hazır olmasını sağlar.
- `npm run build:static` ile `out/` klasöründe statik site üretir.
- `out/` klasörünü GitHub Pages’e yükler ve yayınlar.

---

### 10. Docker ile deploy

Siteyi Docker içinde çalıştırabilirsin. Önerilen akış:

1. **Önce local’de**:
   - `npm run dev` çalıştır.
   - `http://localhost:3000/setup` üzerinden tüm ayarlarını yap.
   - Böylece şu dosyalar dolar:
     - `data/`
     - `.env.local`
     - `public/images/profile.*`
     - `public/cv/*`
     - `public/favicon.*`

2. **Sunucuda** (Docker ile):

   Sunucuda bir klasör oluştur ve içine:

   - Proje dosyalarını
   - Local’den aldığın `data/` klasörünü
   - Local `.env.local` dosyanı
   - Özelleştirdiysen `public/images/profile.*` ve `public/cv/*` dosyalarını

   kopyala.

3. `docker-compose.yml` dosyasını, volume’ları kullanacak şekilde ayarla:

   ```yaml
   services:
     web:
       build: .
       ports:
         - "3000:3000"
       env_file:
         - .env.local
       volumes:
         - ./data:/app/data
         - ./public/images:/app/public/images
         - ./public/cv:/app/public/cv
       restart: unless-stopped
   ```

4. Container’ı başlat:

   ```bash
   docker compose up -d
   ```

Önemli:

- **Veriler host tarafındaki volume’da** tutulur. Container silinsen bile:
  - `data/`
  - `.env.local`
  - `public/images`
  - `public/cv`
  klasörleri silinmez.
- Production ortamında `/setup` kapalıdır (`NODE_ENV=production`), bu yüzden Docker içinde kurulumu değil, öncesinde local kurulumu kullanmalısın.

---

### 11. VPS / Kendi sunucunda deploy

Bir VPS üzerinde çok farklı deploy yöntemleri kullanabilirsin. En yaygın olanlar:

#### 11.1. PM2 + Nginx + HTTPS (Let’s Encrypt)

1. Sunucuda Node.js 22 kur.
2. Projeyi sunucuya kopyala (git clone veya SFTP ile).
3. Proje klasöründe:

   ```bash
   npm install
   npm run init-data
   npm run build
   npm install -g pm2
   pm2 start npm --name resume-site -- start
   pm2 save
   pm2 startup
   ```

4. **Nginx** kur ve 3000 portuna reverse proxy yapacak bir site ayarı oluştur.
5. **Certbot** ile ücretsiz SSL sertifikası al ve otomatik yenileme ayarla.

#### 11.2. systemd + Nginx

PM2 kullanmak istemiyorsan, `npm start` komutunu çalıştıran bir `systemd` servisi tanımlayabilirsin:

- `resume-site.service` içinde:
  - Çalışma klasörü
  - `ExecStart=npm start`
  - Restart politikası
  - Log ayarları

#### 11.3. Caddy

Caddy ile tek bir Caddyfile içinde:

- Alan adını,
- `127.0.0.1:3000`’e reverse proxy ayarını,
- Otomatik HTTPS sertifikası edinmeyi

tanımlayabilirsin.

---

### 12. aaPanel ile kurulum

aaPanel üzerinden hem **Node.js + Nginx** hem de **Docker** ile çalıştırma mümkündür.

#### 12.1. aaPanel + Node.js (Nginx + PM2 altyapılı)

1. aaPanel içinden **Node.js** ve **Nginx** eklentilerini kur.
2. Proje dosyalarını aaPanel’e yükle veya git ile içeri al.
3. aaPanel’in Node.js yöneticisi ile:
   - Proje yolunu tanımla.
   - `npm install`, `npm run init-data`, `npm run build` komutlarını çalıştır.
   - `npm start` ile uygulamayı başlat.
4. aaPanel’de yeni bir site oluştur, Nginx seç ve bu siteyi Node.js uygulamasına reverse proxy yap.
5. aaPanel’in **Let’s Encrypt** entegrasyonu ile HTTPS sertifikası al.

#### 12.2. aaPanel + Docker

1. aaPanel’de Docker eklentisini kur.
2. Bu proje için Docker imajını çek veya kendin build et.
3. Container oluştururken:
   - İç port olarak `3000`,
   - Dış port olarak (örneğin) `8080`,
   - Volume olarak:
     - `data/`
     - `.env.local`
     - `public/images`
     - `public/cv`
   klasörlerini bağla.
4. aaPanel üzerinden Nginx site oluştur ve alan adını container’ın portuna yönlendir.
5. Let’s Encrypt ile HTTPS aktif et.

---

### 13. Güvenlik notları

- **Kesinlikle commit etme**:
  - `data/`
  - `.env.local`
  - Gerçek bilgilerini içeren `public/cv/*.pdf` dosyaları
- Kurulum endpoint’leri (`/api/setup` ve `/api/setup-assets`):
  - Varsayılan olarak sadece **development modunda** çalışır.
  - İstersen ek güvenlik için `SETUP_TOKEN` ortam değişkeni tanımlayıp, isteklerde bu token’ı kullanabilirsin.
- Content Security Policy (CSP) header’ları yaygın saldırı vektörlerini azaltmak için aktif.
- Ek koruma istersen:
  - Nginx veya Caddy seviyesinde rate limiting (istek sınırlandırma),
  - Siteyi tamamen özel kullanacaksan basic auth gibi ek güvenlik katmanları ekleyebilirsin.

---

### 14. Yedekleme ve geri yükleme

Sitenin ayarlarını ve içeriklerini yedeklemek için şu dosya/klasörleri kopyalaman yeterli:

- `data/`
- `.env.local`
- `public/images/profile.*`
- `public/cv/*`
- `public/favicon.*` (özelleştirdiysen)

Yeni bir sunucuya taşımak için:

1. Kodu deploy et (aynı proje dosyaları).
2. Bağımlılıkları kur (`npm install`).
3. Yedekten aldığın klasör ve dosyaları aynı yollar altına kopyala.
4. `npm run build` ve `npm start` çalıştır (veya Docker / process manager’ı yeniden başlat).

---

### 15. Teknik olmayan kullanıcılar için hızlı kontrol listesi

1. Node.js 22 kur.
2. Projeyi indir (`git clone` veya ZIP).
3. `npm install` çalıştır.
4. `npm run dev` çalıştır.
5. Tarayıcıdan `http://localhost:3000/setup` adresini aç.
6. Adım adım bilgilerini gir ve kaydet.
7. `http://localhost:3000/en` veya `http://localhost:3000/tr` adreslerinde sitenin düzgün açıldığını kontrol et.
8. Bir deploy yöntemi seç:
   - Vercel
   - GitHub Pages
   - Docker
   - VPS / aaPanel
9. `data/` ve `.env.local` dosyalarını yedeklemeyi unutma.

---

### 16. Teknik test kontrol listesi

Geliştiriciler veya ileri seviye kullanıcılar için özet test matrisi:

- **Local geliştirme**
  - `npm run init-data`, `data/site.config.json` yokken `data-example/` içeriğinden `data/` klasörünü oluşturur.
  - `npm run dev` hatasız başlar ve `/setup` sayfasına erişilebilir.
  - Kurulum sihirbazı tamamlandığında şu dosyalar güncellenir:
    - `data/site.config.json`
    - `data/content/{dil}/*.json`
    - `data/i18n/{dil}.json`
    - `.env.local`
    - `.installed`
    - `public/images/profile.*`
    - `public/cv/*`
  - Ana sayfa `/`, `/{defaultLanguage}` adresine doğru şekilde yönlendirir.

- **Güvenlik**
  - `data/` git tarafından takip edilmez.
  - `.env.local` git tarafından takip edilmez.
  - `/api/data?file=...` sadece şunlara izin verir:
    - `site.config`
    - `i18n/{lang}`
    - `content/{lang}/{section}` (izin verilen section değerleri ile)
  - `/api/setup` ve `/api/setup-assets`:
    - Production ortamında 403 döner.
    - `SETUP_TOKEN` tanımlıysa, doğru token olmadan gelen istekleri reddeder (header `x-setup-token` veya `?token=`).
  - Production’da dönen cevaplarda CSP, HSTS, X-Frame-Options ve Permissions-Policy header’ları bulunur.

- **Build / production**
  - `npm run build`, `data/` olmayan temiz bir klon üzerinde (init-data sayesinde) başarılı olur.
  - `npm start`, 3000 portunda siteyi sorunsuz yayınlar.

- **GitHub Actions / GitHub Pages**
  - Workflow, `npm run build:static` öncesinde `npm run init-data` çalıştırır.
  - `out/` klasöründe dil rotaları (örneğin `/en`, `/tr`) oluşur.
  - GitHub Pages adresi, siteyi tüm bölümleriyle doğru şekilde gösterir.

- **Docker**
  - `Dockerfile` ile imaj başarıyla build edilir.
  - `data/`, `.env.local`, `public/images`, `public/cv` klasörleri volume olarak bağlandığında, container yeniden oluşturulsa bile veriler korunur.
  - Container içinde `/setup` erişilemez (production modu).

- **Vercel**
  - Proje GitHub deposu üzerinden Vercel’e başarıyla deploy olur.
  - Environment değişkenleri Vercel ayarlarından doğru okunur.
  - Sitemap ve robots.txt dosyaları production URL’sini doğru şekilde içerir.

- **VPS / aaPanel**
  - PM2 veya systemd, süreç çökse ya da sunucu yeniden başlasa bile uygulamayı otomatik olarak ayağa kaldırır.
  - Reverse proxy (Nginx/Caddy), trafiği 3000 portuna doğru yönlendirir.
  - HTTPS sertifikası geçerlidir ve otomatik yenileme çalışır.


