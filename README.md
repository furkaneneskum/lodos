# Lodos

Boğaz kıyısında kurgusal bir rezidans kulesi için geliştirdiğim telefon uygulaması. İstanbul'a kuş bakışı açılır, kuleye iner. Kulede kat seçilir, daire üstten görülür, odalar 360 derece gezilir ve kat rezerve edilir.

**[Uygulamayı aç](https://furkaneneskum.github.io/lodos/)**

<p>
<img src="ekran/ucus.jpg" width="24%" alt="Açılış: Marmara'dan Boğaz'a iniş">
<img src="ekran/kule.jpg" width="24%" alt="Kule, gündüz">
<img src="ekran/drone.jpg" width="24%" alt="Drone modu, tepeden bakış">
<img src="ekran/gece.jpg" width="24%" alt="Kule, gece">
</p>
<p>
<img src="ekran/kat.jpg" width="24%" alt="Kat seçimi">
<img src="ekran/daire.jpg" width="24%" alt="Kuleden çıkan kat ve güneş alan saatler">
<img src="ekran/salon.jpg" width="24%" alt="Salon, 360 derece">
<img src="ekran/teras.jpg" width="24%" alt="Terastan gün doğumu">
</p>

## Özellikler

- **Açılış:** gerçek kıyı çizgisi üzerine kurulu İstanbul'a, Marmara'nın üstünden Boğaz'daki kuleye iniş
- **Drone:** kulenin çevresinde kesintisiz dönme ve tepeden bakış
- **Kat seçimi:** 36 kat; seçilen kat kuleden çekmece gibi çıkar ve içi görünür
- **360 derece gezinme:** salon, mutfak, yatak odası ve teras; telefonu çevirerek de gezilir, manzara kata göre değişir
- **Güneş:** İstanbul'un o anki saatine göre güneşin gerçek yönü, odaya düşen ışık ve her odanın güneş aldığı saatler
- **Rezervasyon:** çini desenini basılı tutarak onay, rezervasyon belgesi
- **Görünüm:** canlı saat, gün doğumu, gündüz ve gece; Türkçe ve İngilizce

## Teknik

| Bölüm | Kullanılanlar |
|---|---|
| Uygulama | React Native, Expo |
| Drone ve 360 derece görüntüleyici | WebGL |
| Sunucu | Python, FastAPI, SQLite, pytest |
| 3D sahneler | Blender (Python ile modellendi) |

Üzerinde en çok durduğum konulardan biri, aynı katın iki kişiye birden verilmemesiydi. Bu kural veritabanındaki benzersiz indeksle sağlanıyor. Testte 8 kişi aynı katı aynı anda istiyor, yalnızca biri alabiliyor.

Drone modunda elde her 10 derecede bir çekilmiş kare ve o karenin derinlik bilgisi var. Aradaki açılar telefonun ekran kartında bu derinliğe göre çiziliyor, bu sayede dönüş akıcı kalıyor ve daha az görüntü indiriliyor.

Bir diğeri güneşti. Güneşin yeri astronomi formülüyle hesaplanıyor, odadaki her noktadan güneşe bir ışın gönderilip pencereden geçip geçmediğine bakılıyor.

Kıyı çizgisi: [GSHHG](https://www.soest.hawaii.edu/pwessel/gshhg/) (LGPL).

## Telefona ekleme

- **iPhone:** bağlantıyı Safari'de aç, Paylaş, Ana Ekrana Ekle
- **Android:** bağlantıyı Chrome'da aç, menü, Ana ekrana ekle

## Not

Bu bir gösterim projesidir. Bina ve fiyatlar kurgusaldır, ödeme alınmaz. Sunucu ücretsiz planda çalıştığı için ilk açılışta geç yanıt verebilir; üyelikler ve rezervasyonlar ara sıra sıfırlanır. Bu depoda yalnızca yayınlanan sürüm bulunur, kaynak kod gizlidir. Tüm hakları saklıdır.
