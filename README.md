# UTTS Takip

BGP 201 Mobil Programlama dönem projesi

| | |
|---|---|
| Öğrenci | Alp Arslan KAYA |
| Öğrenci no | 250408071 |
| Kategori | Kişisel Verimlilik ve Finans |
| Çalışma şekli | [Bireysel / 2 kişilik grup] |
| Teknoloji | React Native (Expo) + TypeScript |
| Demo videosu | [Bağlantı eklenecek] |

## Uygulamanın amacı

UTTS (Ulusal Taşıt Tanıma Sistemi), araçlara takılan Taşıt Tanıma Birimi (TTB) sayesinde yakıt alımlarını elektronik olarak kaydeden sistemdir. Birden fazla aracı olan bir kullanıcının "hangi araç, hangi istasyondan, saat kaçta, ne kadar yakıt aldı ve ne kadar bakiyem kaldı?" sorularına tek yerden cevap bulması zordur.

UTTS Takip bu bilgileri telefonda toplar: kullanıcı araçlarını ekler, bakiye yükler, yakıt alımlarını kaydeder ve geçmişi inceler.

Bu uygulama bir ders projesidir. Resmi UTTS'ye bağlanmaz; araç, yakıt ve bakiye bilgilerini kullanıcı girer.

## Özellikler

- E-posta ve şifre ile kayıt, giriş ve çıkış; uygulama kapansa da oturum açık kalır
- Kayıt olmadan denemek için örnek hesap
- Araç ekleme, listeleme, düzenleme, silme; plakaya veya markaya göre arama
- Araçta TTB takılı olup olmadığını gösterme
- Yakıt alımı ekleme ve silme: araç, istasyon, tarih, saat, litre, litre fiyatı
- Yakıt kayıtlarını araca göre süzme ve istasyona göre arama
- Araç detayında o aracın yakıt geçmişi, toplam harcaması ve toplam litresi
- Bakiye yükleme; yakıt alındıkça bakiyenin kendiliğinden düşmesi
- Bakiye yetersizse kayda izin vermeme, bakiye 1.000 TL'nin altına inince uyarı
- Seçilen şehirdeki akaryakıt istasyonlarını internetten getirme
- Listeden istasyona dokunup doğrudan yakıt formunu açma

## Ekranlar

| Ekran | Görevi |
|---|---|
| Giriş Yap | E-posta ve şifre ile giriş, örnek hesapla deneme |
| Kayıt Ol | Yeni hesap açma |
| Ana Sayfa | Bakiye, bu ayın özeti, son yakıt alımları, çıkış |
| Araçlar | Araç listesi ve arama |
| Araç Detayı | Araç bilgisi ve yakıt geçmişi |
| Araç Ekle / Düzenle | Araç formu |
| Yakıt | Bütün yakıt kayıtları, süzme ve arama |
| Yakıt Alımı Ekle | Yakıt formu |
| İstasyonlar | Şehirdeki istasyonlar (dış servis) |
| Bakiye | Bakiye yükleme ve eski yüklemeler |

## Kullanılan kütüphaneler ve dış servis

| Ad | Ne için kullanıldı |
|---|---|
| Expo (SDK 58), React Native, TypeScript | Uygulamanın temeli |
| React Navigation (native-stack, bottom-tabs, elements) | Ekranlar arası geçiş ve başlık çubuğu |
| react-native-screens, react-native-safe-area-context | React Navigation'ın ihtiyaç duyduğu paketler |
| AsyncStorage | Kullanıcı, araç, yakıt ve bakiye kayıtlarını cihazda saklamak |
| @expo/vector-icons, expo-font | Alt menüdeki simgeler |
| expo-status-bar | Telefonun üst çubuğundaki yazı rengi |
| react-dom, react-native-web | Uygulamayı tarayıcıda deneyebilmek |
| [Photon](https://photon.komoot.io) | Akaryakıt istasyonları (OpenStreetMap verisi, anahtar gerekmez) |

## Veriler nerede duruyor?

Kayıtlar internetteki bir veri tabanında değil, uygulamanın açıldığı cihazın hafızasında durur. Bu işi `src/services/veritabani.ts` dosyası yapar: kayıtları okur, ekler, günceller ve siler.

Ders yönergesi Firebase Authentication ve Firestore kullanılmasını istiyor. **Bu sürümde Firebase yoktur.** Kayıt ve giriş işlemleri `src/services` klasöründe toplandı. Firebase'e geçerken buradaki işlevlerin adları aynı kalırsa ekran dosyalarını değiştirmek gerekmez.

## Klasör yapısı

```
App.tsx              Uygulamanın başladığı dosya
src/
  types/             Kullanıcı, araç, yakıt gibi bilgilerin tanımı
  constants/         tema, ortakStil, secenekler, ornekKayitlar
  utils/             hesap, tarih, kontrol, pencere
  services/          veritabani, kullaniciServisi, istasyonServisi
  context/           OrtakBilgiler (bütün ekranların ortak verisi)
  navigation/        Gezinti (Stack), Sekmeler (Tab), ekranlar
  components/        Dugme, YaziKutusu, SecimDugmeleri, AracKarti,
                     YakitKarti, DurumMesaji, FormKutusu
  screens/           Yukarıdaki 10 ekran
docs/ekranlar/       Ekran görüntüleri
```

Klasör adları ders yönergesindeki gibidir. Dosya, değişken ve işlev adları Türkçedir.

## Kurulum ve çalıştırma

Denemek için giriş ekranındaki **Örnek Hesapla Dene** düğmesi yeterlidir. Örnek hesabın bilgileri: `ornek@example.com` / `123456`.

### Expo Snack ile (kurulum gerekmez)

1. Bilgisayarda [boş Snack projesini bu bağlantıdan açın](https://snack.expo.dev/?platform=web&sdkVersion=58.0.0&name=UTTS+Takip&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2C%40react-native-async-storage%2Fasync-storage%402.2.0%2C%40react-navigation%2Fbottom-tabs%40%5E7.24.0%2C%40react-navigation%2Felements%40%5E2.9.49%2C%40react-navigation%2Fnative%40%5E7.5.5%2C%40react-navigation%2Fnative-stack%40%5E7.22.0%2Cexpo-status-bar%40%7E58.0.6%2Creact-native-safe-area-context%40%7E5.11.1%2Creact-native-screens%40%7E4.31.0%2C%40react-native-masked-view%2Fmasked-view%400.3.2&code=%2F%2F+Bu+dosya+kullan%C4%B1lm%C4%B1yor%2C+silebilirsiniz.%0Aexport+default+%28%29+%3D%3E+null%3B%0A). Sürüm ve paketler hazır gelir.
2. `App.tsx` dosyasını ve `src` klasörünü birlikte sayfanın üzerine sürükleyin. `package.json` dosyasını eklemeyin, eklenirse uygulama açılmaz.
3. Açılan pencerede **Import 2 items** düğmesine basın. Uygulama sağdaki önizlemede açılır.

Eklenen kod Expo'nun sunucusuna yüklenir. Snack'te kaydedilen projeler herkese açıktır.

### Bilgisayarda

Bilgisayarda [Node.js](https://nodejs.org) LTS sürümü, telefonda SDK 58'i açan Expo Go uygulaması gerekir.

```
npm install
npx expo start
```

Telefonda denemek için çıkan QR kodu Expo Go ile okutun. Tarayıcıda denemek için `w` tuşuna basın. PowerShell `npx` komutunu engellerse `npx.cmd expo start` yazın.

TypeScript kontrolü: `npx tsc --noEmit`

## Ekran görüntüleri

| Giriş | Ana Sayfa | Araçlar |
|---|---|---|
| ![Giriş](docs/ekranlar/01-giris.png) | ![Ana Sayfa](docs/ekranlar/02-ana-sayfa.png) | ![Araçlar](docs/ekranlar/03-araclar.png) |

| Araç Detayı | Yakıt | Yakıt Ekle |
|---|---|---|
| ![Araç Detayı](docs/ekranlar/04-arac-detayi.png) | ![Yakıt](docs/ekranlar/05-yakit.png) | ![Yakıt Ekle](docs/ekranlar/06-yakit-ekle.png) |

| İstasyonlar | Bakiye |
|---|---|
| ![İstasyonlar](docs/ekranlar/07-istasyonlar.png) | ![Bakiye](docs/ekranlar/08-bakiye.png) |

Görüntüler, uygulamanın tarayıcı önizlemesinden örnek verilerle alınmıştır.

## Bilinen eksikler

- Firebase yok. Kayıtlar başka bir telefondan görülemez; uygulama silinirse kayıtlar da gider.
- Şifreler cihazda açık olarak saklanır. Bu yüzden gerçek bir şifre kullanılmamalıdır; giriş ekranında da bu uyarı yazar.
- Yakıt kaydı düzenlenemez, silinip yeniden eklenir. Aracın plakası sonradan değiştirilemez.
- İstasyon listesi seçilen şehrin merkezine 20 km uzaklığa kadar, en çok 50 kayıt gösterir. Bilgiler OpenStreetMap'ten geldiği için eksik veya eski olabilir.
- Kamera ve bildirim özelliği yoktur.
- Uygulama tarayıcıda baştan sona denendi, Android ve iPhone için derlendi. Gerçek bir telefonda henüz denenmedi.

## Yapay zekâ kullanım beyanı

Bu projede yapay zekâ aracı olarak Claude Code (Anthropic) kullanıldı. Bu sürümün kodu, bu README, ekran görüntüleri ve sunum dosyaları bu araçla hazırlandı. Proje konusu, istenen özellikler ve ders yönergesi araca öğrenci tarafından verildi.

Öğrencinin sonradan yaptığı değişiklikler: [Buraya yazılacak]
