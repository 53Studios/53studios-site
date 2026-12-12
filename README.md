# 53 Studios · çocuk oyunları sitesi

Çocuk oyunları ve eğitici oyunlar için hazırlanmış, tek sayfalık, sevimli bir tanıtım ve oyun sitesi.

**Canlı site:** <https://53studios.github.io/53studios-site/>

## Dosyalar

- `index.html` · sayfanın içeriği
- `style.css` · renkler, yazı tipleri, tasarım
- `script.js` · mobil menü, maskot, bilmece köşesi
- `games.js` · oynanabilir mini oyunlar
- `assets/favicon.svg` · sekme simgesi

## Oynanabilir oyunlar

- **Sayı Ormanı** · hayvanları say, doğru sayıyı seç
- **Renk Diyarı** · renkleri tanı ve karıştır
- **Harf Balonu** · eksik harfi tamamla
- **Yıldız Kaşifi** · hafıza kartlarını eşleştir
- **Mantık Bahçesi** · sıradaki deseni bul
- **Masal Kutusu** · kahramanını seç, kendi masalını oluştur

## Hemen aç

`index.html` dosyasına çift tıkla; site tarayıcında açılır. Sunucu gerekmez.

## Yayınlama

Site şu anda **GitHub Pages** üzerinde ücretsiz yayında:

- Depo: <https://github.com/53Studios/53studios-site>
- Adres: <https://53studios.github.io/53studios-site/>

Güncelleme yapmak için dosyaları depoya yüklemen yeterli; GitHub Pages birkaç dakika içinde yeni sürümü yayınlar.

## 53studios.com.tr alan adı hakkında

Alan adı (domain) **ücretsiz değildir**; hosting ücretsiz olabilir ama `53studios.com.tr` adresini bir kayıt firmasından (örneğin nic.tr yetkili firmalarından) satın alman gerekir.

Yol haritası:

1. `53studios.com.tr` alan adını satın al.
2. GitHub depoda `Settings → Pages → Custom domain` bölümüne alan adını yaz.
3. Alan adı sağlayıcında DNS kayıtlarını GitHub Pages'e yönlendir (GitHub'ın verdiği A ve CNAME kayıtları).
4. HTTPS'i etkinleştir.

## Kendine göre düzenle

- **Metinler:** `index.html` içinde ara ve değiştir.
- **Oyun kartları:** `index.html` içindeki `game-card` bölümleri.
- **Renkler:** `style.css` dosyasının en üstündeki `:root` bölümü.
- **Oyunlar:** `games.js` içindeki ilgili `start...` fonksiyonları.
- **Bilmeceler ve maskot cümleleri:** `script.js` içindeki `riddles` ve `messages` listeleri.
- **E-posta:** `index.html` içinde `merhaba@53studios.com.tr` adresini kendi adresinle değiştir.

Sevgiyle ve bolca kahkahayla. 💛
