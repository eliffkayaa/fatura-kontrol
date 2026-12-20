FATURA KONTROL PROJESİ

İş Analizi ve Sistem Gereksinimleri Dokümanı

Proje: GÜEM Lojistik – Fatura Kontrol Sistemi
Çalışma alanı: İş analizi ve yazılım geliştirme

⸻

1. Projenin Amacı

GÜEM Lojistik şirketine gelen taşıma faturalarında oluşabilecek hataları ödeme yapılmadan önce tespit etmek amacıyla bir Fatura Kontrol Sistemi geliştirilecektir.

Sistemin temel amacı; fazla ücretlendirme, mükerrer faturalar, yanlış KDV ve tevkifat hesaplamaları, hatalı ek ücretler ve diğer fatura tutarsızlıklarını tespit ederek şirketin gereksiz ödeme yapmasını önlemektir.

Ayrıca muhasebe çalışanlarının fatura kontrol süreçlerini kolaylaştırmak ve hataların nedenlerini anlaşılır şekilde göstermek hedeflenmektedir.

2. Şirketin Mevcut İşleyişi

2.1. Faturaların şirkete ulaşması

* Şirkete gelen faturalar PDF veya e-fatura olarak ulaşıyor.
* Muhasebe çalışanları gelen faturaları muhasebe programına manuel olarak giriyor.
* Faturalar tek tek işleniyor.

2.2. Faturaların kontrol edilmesi

* Taşıma işleminin gerçekleşip gerçekleşmediği konşimento üzerinden kontrol ediliyor.
* Faturadaki fiyatların doğruluğunu kontrol etmek için düzenli ve ortak bir fiyat listesi bulunmuyor.
* Muhasebe çalışanları fiyat konusunda operasyon departmanına danışıyor.
* Operasyon departmanının onay vermesi durumunda fatura ödemeye alınabiliyor.
* Operasyon çalışanlarının yoğun olduğu zamanlarda yeterince incelenmeden onay verilen faturalar olabiliyor.

2.3. Anlaşmalı fiyatların yönetimi

* Anlaşmalı firmalardan gelen fiyat tekliflerinin çoğu e-posta yoluyla ulaşıyor.
* Bazı büyük firmalarla yıllık sözleşmeler bulunuyor.
* Fiyat görüşmelerini operasyon departmanı yürütüyor.
* Fiyat bilgilerini muhasebeye düzenli olarak ileten belirli bir kişi bulunmuyor.
* Operasyon çalışanları fiyat değişikliklerinde kendi Excel dosyalarını güncelliyor.
* Herkesin kullandığı ortak ve merkezi bir fiyat listesi bulunmuyor.
* Fiyatların güncel ve doğru olup olmadığını kontrol eden düzenli bir mekanizma bulunmuyor.

3. Tespit Edilen Problemler

1. Faturaların manuel olarak işlenmesi zaman kaybına ve hata ihtimaline neden oluyor.
2. Güncel anlaşmalı fiyatların muhasebeye düzenli iletilmemesi fiyat kontrolünü zorlaştırıyor.
3. Fiyatların farklı Excel dosyalarında tutulması bilgi tutarsızlığı oluşturabiliyor.
4. Operasyon departmanından alınan sözlü onaylar her zaman yeterli kontrol sağlamayabiliyor.
5. Mükerrer faturalar tekrar ödeme riskine neden olabiliyor.
6. Fatura hatalarının nedenlerini ve firmalara göre dağılımını takip etmek zorlaşıyor.
7. İtiraz sürelerinin kaçırılması şirket açısından ek maliyet oluşturabiliyor.
8. Geçmişte ödenen faturaların tekrar gelmesi durumunda mükerrerlik kontrolüne ihtiyaç duyuluyor.

4. Mevcut Finansal Durum

Muhasebe sorumlusunun verdiği bilgilere göre:

* Şirketin aylık yaklaşık 40.000–50.000 TL fazla ödeme yaptığı tahmin ediliyor.
* Bu tutar bütün fatura hatalarının toplam zararı değil, taşıyıcılara fazladan ödenen para olarak ifade ediliyor.
* Kesinleşmiş bir muhasebe kaydı bulunmuyor.
* Fazla ödemelerin hata türlerine göre dağılımı bilinmiyor.
* En çok ek ücretlerden ve mükerrer ödemelerden kaynaklandığı düşünülüyor ancak kesin rakam bulunmuyor.
* Şirketin aylık yaklaşık 300 fatura işlediği, bunların 20–30 tanesinin hatalı olabileceği belirtiliyor.

Proje kararı: 40.000–50.000 TL tutarı sistemde kesin zarar olarak gösterilmeyecektir. Bu bilgi yaklaşık tahmin olarak raporlanacak, sistemin hesapladığı fazla ödeme ise yüklenen faturalardan elde edilecektir.

5. Geliştirilecek Sistemden Beklentiler

Muhasebe sorumlusunun beklentilerine göre sistemde şu özellikler bulunmalıdır:

1. Ödeme yapılmadan önce hatalı faturaların görüntülenmesi.
2. Hangi firmadan ne kadar fazla ödeme istendiğinin gösterilmesi.
3. İtiraz için kalan sürenin takip edilebilmesi.
4. Her faturadaki hatanın nedeninin ayrı ayrı gösterilmesi.
5. İtiraz sırasında kullanılabilecek hata açıklamalarının sunulması.
6. Daha önce kontrol edilmiş faturaların kayıtlarına erişilebilmesi.
7. Geçmişte ödenmiş faturaların tekrar gelmesi durumunda uyarı verilmesi.
8. Tespit edilen fazla ödemelerin hata türüne ve firmaya göre ayrılması.

6. Fonksiyonel Gereksinimler

Geliştirilecek sistemin yerine getirmesi beklenen işlevler:

FR-01: Kullanıcı fatura verilerini sisteme aktarabilmelidir.

FR-02: Sistem fatura numarası ve firma bilgisine göre mükerrer fatura kontrolü yapmalıdır.

FR-03: Aynı konteyner numarasına sahip farklı faturalar olası mükerrer kayıt olarak işaretlenmelidir.

FR-04: Fatura tutarları anlaşmalı fiyat listesiyle karşılaştırılmalıdır.

FR-05: Taşıma ücreti ve ek ücretler ayrı ayrı kontrol edilmelidir.

FR-06: KDV oranı ve KDV tutarı kontrol edilmelidir.

FR-07: Tevkifat bilgileri kontrol edilmelidir.

FR-08: Taşıma ücreti, ek ücret ve vergi hesaplamaları sonucunda toplam tutarın doğruluğu kontrol edilmelidir.

FR-09: Fiyat listesinde bulunmayan konteyner ölçüleri uyarı vermelidir.

FR-10: Her hata için fatura numarası, hata kuralı, beklenen değer ve faturadaki değer gösterilmelidir.

FR-11: Sistem hatalı faturaları firma bazında listeleyebilmelidir.

FR-11a: Sistem, bütün yüklenen faturaları fatura numarası, firma adı, fatura tarihi ve ödeme durumuyla ayrı bir açılır alanda göstermeli; bu alan başlangıçta kapalı olmalıdır.

FR-11b: Hatalı faturalar alanı yalnızca kontrol kuralı bulgusu olan faturaları göstermelidir. Ödeme durumu tek başına hata sayılmamalıdır.

FR-12: İtiraz süresinin takibi için gerekli tarih bilgileri kullanılmalıdır.

FR-13: Geçmiş fatura ve hata kayıtları görüntülenebilmelidir.

FR-13a: Yeni faturalar bağımsız geçmiş kayıt dosyasıyla firma adı ve fatura numarası birlikte eşleştirilerek karşılaştırılmalıdır. Eşleşen geçmiş kaydın ödeme durumu tam olarak `Ödendi` ise mükerrer uyarısı üretilmelidir. `Bekliyor`, `Ödenmedi`, boş veya yüklenen faturalarla eşleşmeyen geçmiş kayıtlar uyarı üretmemelidir.

FR-14: Sistem yüklenen faturalar üzerinden tespit edilen fazla ödeme tutarını hesaplamalıdır.

7. Teknik Gereksinimler ve Mevcut Prototip

Projenin ilk prototipinde CSV dosyaları üzerinden çalışılmaktadır.

Kullanılan temel dosyalar:

* faturalar.csv: Test faturalarının tutulduğu dosya.
* gecmis-faturalar.csv: Yüklenen dosyadan bağımsız geçmiş fatura ve ödeme durumu kayıtları.
* karsilastirma.csv: Anlaşmalı fiyatların ve beklenen fiyatların tutulduğu dosya.
* beklenen-hatalar.md: Testlerde bulunması beklenen hataların listesi.

JavaScript kullanılarak CSV verilerinin okunması ve kontrol edilmesi planlanmaktadır.

Tespit edilen bütün hatalar ortak bir hata listesinde toplanacaktır.

Test aşamasında programın bulduğu hata türü ve sayıları ile beklenen sonuçlar karşılaştırılacaktır. Geçmiş kayıt CSV'sine yüklenen fatura dosyasının tamamı kopyalanmamalıdır; bu durumda aynı girdiler yapay olarak geçmiş mükerrer uyarılarına dönüşür.

Önemli: CSV ile çalışan mevcut prototip, gerçek e-fatura entegrasyonu veya muhasebe programıyla bağlantı kurulduğu anlamına gelmez.



8. Sonuç

GÜEM Lojistik’teki temel problem yalnızca hatalı fatura gelmesi değildir. Fatura, fiyat ve taşıma bilgilerinin farklı süreçlerde tutulması; muhasebe ve operasyon arasındaki bilgi akışının yeterince düzenli olmaması da kontrol sürecini zorlaştırmaktadır.

Geliştirilecek Fatura Kontrol Sistemi, ödeme öncesinde fatura hatalarını tespit etmeyi, fazla ödemeleri hesaplamayı, hata nedenlerini açıklamayı ve geçmiş kayıtları takip etmeyi hedeflemektedir.

Projenin sonraki aşamasında mevcut test verileri iyileştirilecek, kontrol kuralları doğrulanacak ve gerçek şirket işleyişine uygun veri aktarım yöntemleri değerlendirilecektir.

## Yasal İtiraz Süresi Takibi

Sonuç ekranındaki kapalı varsayılan açılır kutu, yalnızca hata veya olası hata bulunan firma+fatura numarası kimliklerini izler. Ödeme durumu tek başına takip nedeni değildir. Süre, fatura tarihinden değil CSV'deki `gelis_tarihi` takvim gününden hesaplanır; son itiraz günü geliş tarihine 8 takvim günü eklenerek bulunur. Tarihler saat dilimine çevrilmeden takvim günü seri numarasıyla karşılaştırılır.

8–4 gün `Süre devam ediyor`, 3–1 gün `Süre yaklaşıyor`, 0 gün `Son gün`, negatif değer `Süresi dolmuş` olarak gösterilir. “3 gün ve altı” özeti 0 günü de kapsar; son gün ayrı kırmızı gruptadır. `gelis_tarihi` boş veya geçersizse tarih tahmin edilmez ve ayrı eksik tarih grubunda gösterilir. Tarihler yalnızca sentetik test verisidir, gerçek şirket kayıtlarını temsil etmez.

Güncel örnekte hatalı kimlikler içinde FirmaA/F001 8 gün, FirmaC/F003 4 gün, FirmaB/F005 3 gün, FirmaC/F007 1 gün, FirmaA/F012 son gün, FirmaA/F015 süresi dolmuş, FirmaA/F018 geliş tarihi eksik, FirmaC/F019 8 gün olarak test edilir. Hatasız dosyadaki fatura takip listesine eklenmemelidir.

## Gereksinimler
**Kullanıcı hikayesi 1:** Muhasebe sorumlusu olarak aynı faturanın sistemde iki kez ödenmesini istemiyorum.
. Kabul kriteri
- Aynı firma ve aynı fatura numarasıyla sisteme gelen ikinci fatura mükerrer fatura olarak işaretlenmelidir. Böylece sistemde tekrarlanma olmaz
- Fatura numarası aynı ancak firma farklıysa mükerrer uyarısı verilmemelidir.
- Aynı firmadan farklı konteynerlere ait farklı faturalar mükerrer sayılmamalıdır.
---
**Kullanıcı hikayesi 2:** Muhasebe sorumlusu olarak faturalarda yer alan ek ücretlerin (bekleme ücreti, yakıt farkı, elleçleme ücreti vb.) doğru ve eksiksiz girildiğini otomatik olarak kontrol edilmesini istiyorum. Böylece hatalı ücretlendirilmelerin önüne geçebilirim
  . Kabuk kriterleri
  - Sistem, faturada yer alan ek ücreti ayrı ayrı okuyabilmelidir.
  - Ek ücretlerin ilgili taşıma ve hizmet kaydıyla eşleşmesi kontrol edilmedilidir.
  - Yanlış ve tanımlı olmayan ek ücretler tespit edilip uyarı verilmelidir
---
 **Kullanıcı hikayesi 3:** Muhasebe sorumlusu olarak konteyner boyutlarının doğru girilmesini ve faturanın gerçek konteyner boyutuna göre hesaplanmasını istiyorum
    . Kabul kriteri
    - Sisteme girilen konteyner boyutu, rezervasyon belgesindeki konteyner bilgisiyle karşılaştırılmalıdır. Uyuşma olmuyorsa sistem uyarı vermelidir

 ---
**Kullanıcı hikayesi 4:** Muhasebe sorumlusu olarak faturadaki taşıma ücretinin onaylanmış navlun teklifi veya taşıma tarifesiyle karşılaştırılmasını isitiyorum
      . Kabul kriterleri
      - Faturadaki taşıma ücreti, anlaşmalı fiyat tarifesi ve taşıma kayıtlarıyla karşılaştırılımalıdır
      - İki tutar arasında fark varsa sistem uyarı vermelidir
      - Kontrol sonucu tespit edilen fiyat farkı kullanıcıya gösterilmelidir

---
**Kullanıcı hikayesi 5:** Muhasebe sorumlusu olarak KDV-Tevkifat oranlarının faturada yanlış hesaplanmasını istemiyorum.
     . Kabul kriterleri
    - Faturadaki oranlar kontrol edilmelidir.
    - Uygulanan tevkifat oranı, Gelir İdaresi Başkanlığı'nın güncel KDV Genel Uygulama Tebliği ve ilgili mevzuat hükümleriyle karşılaştırılmalıdır
    - Tevkifat uygulanması gereken işlem türü belirlenmelidir. Faturaya girilen tevkifat oranı ilgili işlem türü için geçerli oranla uyuşmuyorsa sistem uyarı vermelidir.

---

**Kullanıcı hikayesi 6:** Bir muhasebe sorumlusu olarak yeni gelen faturaların geçmişte ödenmiş faturalarla karşılaştırılmasını istiyorum. Böylece aynı faturanın tekrar gönderilmesi durumunda mükerrer ödeme yapılmasını önleyebilirim.

  .Kabul Kriterleri
- Sistem, yeni gelen faturayı geçmiş dönemlerdeki faturalarla karşılaştırmalıdır.
- Aynı firma adı ve fatura numarasına sahip geçmiş kaydın ödeme durumu tam olarak `Ödendi` ise mükerrer fatura uyarısı vermelidir; diğer durumlar ödenmiş kabul edilmemelidir.
- Uyarıda eşleşen faturanın bilgileri ve ödeme durumu gösterilmelidir.

**Kullanıcı hikayesi 7:** Bir muhasebe sorumlusu olarak operasyon veya satın alma departmanından alınan güncel ve onaylanmış fiyat listesinin sisteme aktarılmasını istiyorum. Böylece gelen faturaları anlaşmalı fiyatlarla karşılaştırarak hatalı veya fazla ücretlendirmeleri tespit edebilirim.

 .Kabul Kriterleri
- Fiyat listesi, firmalardan alınan sözleşme ve fiyat tekliflerine göre yetkili personel tarafından hazırlanmalıdır.
- Fiyat listesi, fiyat değişikliklerinde yetkili personel tarafından güncellenebilmelidir.
- Onaylanan fiyat listesi sisteme aktarılmalı ve fatura kontrollerinde kullanılmalıdır.

---

## KDV Tevkifatı: Mevzuat ve Proje Varsayımları

**KDV tevkifatı**, hesaplanan KDV'nin belirli bir kısmının alıcı tarafından kesilerek sorumlu sıfatıyla beyan edilmesidir. Bu projedeki oran, kesilen KDV payını ifade eder; matrah üzerinden uygulanan KDV oranı değildir.

### Projenin kontrol ettiği örnek kural

- **Kara yolu yük taşımacılığı:** Proje varsayımı, yurt içi kara yolu yük taşıma hizmeti için KDV'nin **2/10'unun** tevkif edilmesidir. CSV'deki `0.2`, `2/10` yani KDV'nin yüzde 20'si olarak okunur.
- **Deniz ve hava:** Proje kuralı bu taşıma türlerinde tevkifat beklememektir. Bu, taşımacılık türüne dayalı bu örnek kontrolün varsayımıdır; başka nitelikteki bir hizmetin veya özel durumun hiçbir tevkifat doğuramayacağı anlamına gelmez.
- **Eşik:** Mevzuattaki alt sınır, her bir kısmi tevkifat kapsamındaki işlemin **KDV dahil bedeline** uygulanır. İşlem bedeli ilgili yılın VUK 232 fatura düzenleme sınırını aşarsa tevkifat matrahının tamamı üzerinden hesaplanır. 2026 için bu tutar 12.000 TL'dir. Eşik her yıl güncellenebileceğinden kod başındaki ayar da işlem yılı için kontrol edilmelidir.
- **Uygunluk şartları:** Mevzuat belirli alıcıları ve kapsam içindeki hizmetleri tanımlar. Bu uygulama alıcı statüsü, hizmetin gerçekten yük taşımacılığı olup olmadığı, alt yüklenici ilişkisi veya istisnaları CSV'den doğrulamıyor. Bu nedenle verdiği sonuç, hukuki uygunluk kararı değil proje verisine göre kural kontrolüdür.

### Hesaplama örneği

Güncel test verisinde F002'nin matrahı 16.000 + 1.500 = 17.500 TL, KDV'si 3.500 TL ve KDV dahil toplamı 21.000 TL'dir. Kara taşımacılığı için tevkifat oranı `0.2` olduğunda tevkifat `3.500 × 0.2 = 700 TL`; nakliyeciye ödenecek tutar `21.000 − 700 = 20.300 TL` olur. Tutarlar kuruşa yuvarlanır.

### Kaynaklar

1. **Kapsam ve oran:** [GİB KDV Genel Uygulama Tebliği, I/C-2.1.3.2.11](https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=MEVZUAT_TEBLIGLER%2FUNIVERSAL%2F2026%2Fkdv_genteb.pdf#page=37) — yük taşımacılığı için 2/10, kapsam ve kargo/alt yüklenici koşulları.
2. **KDV dahil alt sınır:** Aynı Tebliğ, I/C-2.1.3.4.1 ve devamı (aynı [GİB Tebliğ metni](https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=MEVZUAT_TEBLIGLER%2FUNIVERSAL%2F2026%2Fkdv_genteb.pdf)) — işlem KDV dahil bedeli VUK 232 sınırını aşmadığında tevkifat yok; aşarsa bedelin tamamı dikkate alınır.
3. **2026 tutarı:** [GİB Vergi Usul Kanunu Genel Tebliği Sıra No. 588](https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=MEVZUAT_TEBLIGLER%2FUNIVERSAL%2F2025%2F213_Teblig588.pdf#page=2) — VUK 232 için 2026 fatura düzenleme sınırı 12.000 TL.
4. **Vergi sorumluluğunun kanuni dayanağı:** [3065 sayılı Katma Değer Vergisi Kanunu, madde 9](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.3065.pdf).
