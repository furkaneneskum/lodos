# Lodos

Boğaz kıyısında kurgusal bir rezidans kulesi için geliştirdiğim telefon uygulaması. İstanbul'a kuş bakışı açılır, kuleye iner. Kulede kat seçilir, daire üstten görülür, odalar 360 derece gezilir ve kat rezerve edilir.

**[Uygulamayı aç](https://furkaneneskum.github.io/lodos/)**

<p>
<img src="ekran/ucus.jpg" width="24%" alt="Açılış uçuşu: İstanbul'a yukarıdan bakış">
<img src="ekran/kule.jpg" width="24%" alt="Kule, sabah görünümü">
<img src="ekran/kat.jpg" width="24%" alt="Kat seçimi">
<img src="ekran/gece.jpg" width="24%" alt="Kat seçimi, gece görünümü">
</p>
<p>
<img src="ekran/daire.jpg" width="24%" alt="Dairenin üstten görünümü">
<img src="ekran/salon.jpg" width="24%" alt="360 derece gezilen salon">
<img src="ekran/belge.jpg" width="24%" alt="Rezervasyon belgesi">
</p>

## Özellikler

- **Açılış:** harita yüksekliğinden kuleye inen 3D uçuş, irtifa ve hedef göstergesi
- **Kat seçimi:** 36 kat, kaydırarak geçiş, kata göre fiyat, alan ve yükseklik
- **Daire:** döndürülebilen kat planı; salon, mutfak, yatak odası ve terasta 360 derece gezinme
- **Rezervasyon:** çini desenini basılı tutarak onay, rezervasyon belgesi
- **Görünüm:** sabah ve gece, Türkçe ve İngilizce

## Teknik

| Bölüm | Kullanılanlar |
|---|---|
| Uygulama | React Native, Expo |
| 360 derece görüntüleyici | WebGL |
| Sunucu | Python, FastAPI, SQLite, pytest |
| 3D sahneler | Blender (Python ile modellendi) |

Üzerinde en çok durduğum konulardan biri, aynı katın iki kişiye birden verilmemesiydi. Bu kural veritabanındaki benzersiz indeksle sağlanıyor. Testte 8 kişi aynı katı aynı anda istiyor, yalnızca biri alabiliyor.

## Telefona ekleme

- **iPhone:** bağlantıyı Safari'de aç, Paylaş, Ana Ekrana Ekle
- **Android:** bağlantıyı Chrome'da aç, menü, Ana ekrana ekle

## Not

Bu bir gösterim projesidir. Bina ve fiyatlar kurgusaldır, ödeme alınmaz. Sunucu ücretsiz planda çalıştığı için ilk açılışta geç yanıt verebilir; üyelikler ve rezervasyonlar ara sıra sıfırlanır. Bu depoda yalnızca yayınlanan sürüm bulunur, kaynak kod gizlidir. Tüm hakları saklıdır.
