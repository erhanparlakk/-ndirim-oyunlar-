# Kafe masa oyunları

Aynı masadaki 2-6 kişi QR kodu okutur, adını yazar, kendi telefonundan oynar. 54 oyundan biri (listedeki 50 oyun, araba yarışı, basket, kafa topu, denge tahtası) rastgele gelir: önce deneme turu, sonra asıl tur. O günün ilk oynayışı zorunlu 3, 4 ya da 5 oyunluk seridir (sayıyı oyunu başlatan seçer), oyunlar kendiliğinden ilerler. En çok birinci olan indirim kuponunu alır; eşitlikte eşit kalanlar son bir oyun oynar. Sonraki oyunlar indirimsizdir. QR okutunca 15 dakikalık oturum açılır; süre dolunca (süren seri bitince) telefon çıkarılır.

- `js/ayar.js`: kafe adı, indirim oranı, masa sayısı, sunucular
- `masalar.html`: masa QR kartlarını hazırlar ve yazdırır
- `js/ana.js`: masa akışı, `js/ag.js`: bağlantı, `js/oyunlar*.js`: oyunlar (listedeki 50 oyun `oyunlar3.js` sonunda sıralı), `js/veri*.js`, `js/sorular.js`: içerik
- `js/uc.js`: 3B sahne; oyunların çizim komutlarını ışıklı, gölgeli cisimlere çevirir
- `js/sozluk.txt`: kelime oyunlarının sözlüğü, dictionary-tr (MIT, Harun Reşit Zafer) paketinden süzüldü
- `lib/`: three.js (MIT), MQTT.js (MIT), qrcode-generator (MIT)

Derleme yok, dosyalar olduğu gibi yayınlanır. HTTPS gerekir.
