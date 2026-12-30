/* Kafenin ayarları. Değiştirmek için yalnız bu dosyaya dokunmak yeter. */
const KAFE={
 ad:'Masa oyunları',        // kafenin adı
 indirim:10,                // birinciye yüzde kaç
 masa:12,                   // kafedeki masa sayısı
 anahtar:'kmo-7f3a9c21',    // bu kafeye özel kanal adı
 sunucu:['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'],
 ek:['araba','basket','kafa','denge'], // 50 oyunluk listeye eklenenler; 'hepsi' yazılırsa 47 oyun daha açılır
 onizleme:false             // true: yalnız tek kişilik deneme açılır
};
