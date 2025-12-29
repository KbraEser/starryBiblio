# StarryBiblio

StarryBiblio, Google OAuth2 ile güvenli kimlik doğrulama ve Google Books API entegrasyonu ile kitap arama ve yönetim özellikleri sunan modern bir kütüphane yönetim uygulamasıdır.

## 🚀 Özellikler

### Kimlik Doğrulama

- **Google OAuth2** ile güvenli giriş ve kayıt
- **httpOnly Cookie** tabanlı token yönetimi (güvenlik odaklı)
- **Mock Backend** desteği (geliştirme ve test için)
- **State Token** ile CSRF koruması
- Otomatik oturum yönetimi

### Kitap Yönetimi

- Google Books API ile kitap arama
- Kitap detay sayfaları
- Okuma listesi yönetimi
- Koleksiyon oluşturma
- Okunmuş kitaplar takibi

### Kullanıcı Deneyimi

- Modern ve responsive tasarım
- Tailwind CSS ile stil yönetimi
- React Router ile sayfa yönlendirme
- Redux Toolkit ile state yönetimi
- Formik + Yup ile form validasyonu

## 📋 Gereksinimler

- Node.js (v18 veya üzeri)
- npm veya yarn
- Google Cloud Console'da OAuth2 Client ID

## 🛠️ Kurulum

### 1. Projeyi Klonlayın

```bash
git clone <repository-url>
cd starryBiblio
```

### 2. Bağımlılıkları Yükleyin

```bash
npm install
```

### 3. Ortam Değişkenlerini Yapılandırın

Proje kök dizininde `.env` dosyası oluşturun:

```env
# Google OAuth2 Yapılandırması
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
VITE_GOOGLE_REDIRECT_URI=http://localhost:5173/auth/callback

# Backend Yapılandırması
VITE_API_BASE_URL=http://localhost:3000/api
VITE_USE_MOCK_BACKEND=true

# Google Books API (Opsiyonel)
VITE_GOOGLE_BOOKS_API_KEY=your_google_books_api_key_here
```

### 4. Google OAuth2 Client ID Oluşturma

1. [Google Cloud Console](https://console.cloud.google.com/)'a gidin
2. Yeni bir proje oluşturun veya mevcut projeyi seçin
3. **APIs & Services > Credentials** bölümüne gidin
4. **Create Credentials > OAuth client ID** seçin
5. Application type olarak **Web application** seçin
6. **Authorized redirect URIs** kısmına `http://localhost:5173/auth/callback` ekleyin
7. Oluşturulan Client ID'yi `.env` dosyasına ekleyin

### 5. Uygulamayı Çalıştırın

```bash
npm run dev
```

Uygulama `http://localhost:5173` adresinde çalışacaktır.

## 🔐 Güvenlik Özellikleri

### Token Yönetimi

- **httpOnly Cookies**: Access token ve refresh token'lar httpOnly cookie'de saklanır
- **Frontend Erişimi Yok**: Token'lara JavaScript ile erişilemez (XSS koruması)
- **Otomatik Yenileme**: Backend tarafından token yenileme işlemi yönetilir

### CSRF Koruması

- **State Token**: Her OAuth2 isteğinde benzersiz state token kullanılır
- **One-Time Use**: State token'lar tek kullanımlıktır
- **Validation**: Callback'te state token doğrulanır

### Mock Backend

- Geliştirme ve test için mock backend desteği
- Production'da gerçek backend kullanılmalıdır

## 🧪 Geliştirme

### Mock Backend Kullanımı

Mock backend'i aktif etmek için `.env` dosyasında:

```env
VITE_USE_MOCK_BACKEND=true
```

Mock backend kullanıldığında:

- Token'lar sessionStorage'da saklanır (sadece test için)
- Gerçek backend API çağrıları yapılmaz
- Kullanıcı bilgileri mock verilerle doldurulur

### Production Kullanımı

Production için:

```env
VITE_USE_MOCK_BACKEND=false
VITE_API_BASE_URL=https://your-api-domain.com/api
```

## 📝 Scripts

```bash
# Geliştirme sunucusunu başlat
npm run dev

# Production build oluştur
npm run build

# Build önizlemesi
npm run preview

# Lint kontrolü
npm run lint
```

## 🛡️ Güvenlik Notları

1. **Environment Variables**: `.env` dosyasını asla commit etmeyin
2. **httpOnly Cookies**: Production'da mutlaka httpOnly cookie kullanın
3. **HTTPS**: Production'da HTTPS kullanın
4. **CORS**: Backend'de CORS ayarlarını doğru yapılandırın
5. **State Token**: Her OAuth2 akışında yeni state token oluşturun

## 🔧 Teknolojiler

- **React 19** - UI kütüphanesi
- **TypeScript** - Tip güvenliği
- **Vite** - Build tool ve dev server
- **Redux Toolkit** - State yönetimi
- **React Router** - Sayfa yönlendirme
- **Formik + Yup** - Form yönetimi ve validasyon
- **Google OAuth2** - Kimlik doğrulama
- **Google Books API** - Kitap verileri

## 📄 Lisans

Bu proje özel bir projedir.

---

**Not**: Bu uygulama OAuth2 güvenlik standartlarına uygun olarak geliştirilmiştir. Production kullanımından önce güvenlik ayarlarını gözden geçirmeyi unutmayın.
