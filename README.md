# CivilCalc – İnşaat Mühendisliği Hesap Makinesi (PWA) Kurulumu

Bu depo, CivilCalc hesap makinesinin Windows, Android, iPhone/iPad ve Mac'e **uygulama olarak kurulabilen** sürümüdür.
İnternet olmadan da çalışır.

## Klasördeki dosyalar

| Dosya | Görevi |
|---|---|
| `index.html` | Uygulamanın kendisi |
| `math.min.js` | Hesap kütüphanesi (çevrimdışı çalışsın diye pakete dahil) |
| `manifest.webmanifest` | Uygulama adı, simgesi, renkleri |
| `sw.js` | İnternetsiz çalışmayı ve güncellemeleri yönetir |
| `icons/` | Uygulama simgeleri |

## 1. GitHub Pages'e yükleme (bir kez, ~5 dakika)

1. github.com'da oturum açın → sağ üstte **+** → **New repository**.
2. Ad: `statik` (ya da istediğiniz bir ad). **Public** seçin → **Create repository**.
3. Açılan sayfada **uploading an existing file** bağlantısına tıklayın.
4. Bu klasörün **içindeki** tüm dosyaları ve `icons` klasörünü sürükleyip bırakın
   (zip'in kendisini değil, içindekileri). **Commit changes**'e basın.
5. Depoda **Settings** → soldan **Pages** →
   *Source*: **Deploy from a branch**, *Branch*: **main** / **(root)** → **Save**.
6. 1–2 dakika sonra adresiniz hazır olur:
   `https://KULLANICI-ADINIZ.github.io/statik/`

## 2. Cihazlara kurulum

- **Android (Chrome):** adresi açın → sağ üst ⋮ → **Uygulamayı yükle** (veya *Ana ekrana ekle*).
- **iPhone / iPad (Safari):** adresi açın → **Paylaş** düğmesi → **Ana Ekrana Ekle**.
  (iOS'ta kurulum yalnızca Safari'den yapılır.)
- **Windows (Edge veya Chrome):** adresi açın → adres çubuğundaki **Yükle** simgesi
  (veya ⋯ → *Uygulamalar* → *Bu siteyi uygulama olarak yükle*). Başlat menüsüne eklenir, kendi penceresinde açılır.
- **Mac:** Safari → **Dosya → Dock'a Ekle**, ya da Chrome/Edge'de adres çubuğundaki **Yükle** simgesi.

İlk açılıştan sonra uygulama internet olmadan da çalışır.

## 3. Güncelleme yayınlamak

1. Değiştirdiğiniz `index.html` dosyasını GitHub'daki depoya tekrar yükleyin (aynı adla, üzerine yazar).
2. `sw.js` dosyasında `SURUM` satırını bir artırın, örn. `statik-v1.2.1` → `statik-v1.2.2`, onu da yükleyin.
3. Kullanıcılar uygulamayı açtığında altta **“Yeni sürüm hazır – Yenile”** çıkar.

## İleride: App Store / Google Play

Mağazada listelemek isterseniz aynı dosyalar Capacitor ile iOS/Android uygulamasına sarılabilir.
Google Play için PWABuilder.com adresine GitHub Pages bağlantınızı vermeniz yeterlidir (25 $ tek seferlik geliştirici hesabı).
App Store için Mac + Xcode ve yıllık 99 $ Apple geliştirici hesabı gerekir.

---
Hazırlayan: Y. İnşaat Mühendisi Olgu OZAN · olguozan@gmail.com
