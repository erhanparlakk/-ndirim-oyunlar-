/* Kafenin ayarları. Değiştirmek için yalnız bu dosyaya dokunmak yeter. */
const KAFE={
 ad:'Masa oyunları',        // kafenin adı
 indirim:10,                // birinciye yüzde kaç
 masa:30,                   // kafedeki masa sayısı
 sure:45,                   // her oyunun süresi, saniye
 deneme:12,                 // deneme turunun süresi, saniye
 oturum:15,                 // QR okutulduktan kaç dakika sonra telefon çıkarılsın
 konum:null,                // kafenin konumu [enlem,boylam]; yazılırsa yalnız kafedekiler girebilir
 mesafe:150,                // konumdan en çok kaç metre uzakta girilebilir
 anahtar:'kmo-7f3a9c21',    // bu kafeye özel kanal adı
 sunucu:['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'],
 ek:['araba','basket','kafa','denge'], // 50 oyunluk listeye eklenenler; 'hepsi' yazılırsa 47 oyun daha açılır
 onizleme:false             // true: yalnız tek kişilik deneme açılır
};
