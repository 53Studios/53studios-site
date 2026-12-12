# 53 Studios · çocuk oyunları sitesi

Çocuk oyunları ve eğitici oyunlar için hazırlanmış, tek sayfalık, sevimli bir tanıtım sitesi.

## Dosyalar

- `index.html` · sayfanın içeriği
- `style.css` · renkler, yazı tipleri, tasarım
- `script.js` · mobil menü, maskot, bilmece köşesi
- `assets/favicon.svg` · sekme simgesi

## Hemen aç

`index.html` dosyasına çift tıkla; site tarayıcında açılır. Sunucu gerekmez.

## Ücretsiz yayınlama (hosting)

Site statik olduğu için hosting ücretsiz olabilir. En kolay seçenekler:

1. **Netlify Drop** · <https://app.netlify.com/drop> adresine bu klasörü sürükle bırak. Anında ücretsiz bir adres verir.
2. **GitHub Pages** · Klasörü bir GitHub deposuna yükle, `Settings → Pages` bölümünden yayınla.
3. **Cloudflare Pages** veya **Vercel** · Ücretsiz planlarıyla aynı şekilde yayınlayabilirsin.

## 53studios.com.tr alan adı hakkında

Alan adı (domain) **ücretsiz değildir**; hosting ücretsiz olabilir ama `53studios.com.tr` adresini bir kayıt firmasından (örneğin nic.tr yetkili firmalarından) satın alman gerekir. Genelde yıllık bir ücreti vardır.

Yol haritası:

1. `53studios.com.tr` alan adını satın al.
2. Siteyi ücretsiz bir hostinge yükle (yukarıdaki seçenekler).
3. Hosting panelinde **DNS** ayarlarına alan adını bağla (hostingin sana verdiği adres kayıtlarını gir).
4. HTTPS sertifikası çoğu ücretsiz hostingte otomatik gelir.

> Not: `.com.tr` kaydı için bazı firmalar ek belge isteyebilir; satın alırken firmanın yönergelerine bak.

## Kendine göre düzenle

- **Metinler:** `index.html` içinde ara ve değiştir.
- **Oyun kartları:** `index.html` içindeki `game-card` bölümleri.
- **Renkler:** `style.css` dosyasının en üstündeki `:root` bölümü.
- **Bilmeceler ve maskot cümleleri:** `script.js` içindeki `riddles` ve `messages` listeleri.
- **E-posta:** `index.html` içinde `merhaba@53studios.com.tr` adresini kendi adresinle değiştir.

Sevgiyle ve bolca kahkahayla. 💛
