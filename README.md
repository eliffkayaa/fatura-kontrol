# SORUN
-  Lojistik şirketimize tedarikçilerden ve nakliye firmalarından gelen yanlış faturalar.
  ## 1.Kimi etkiliyor ?
  - Kontrolu gerçekleştiren muhasebe çalışanlarını
  - Şirketi ve müşterileri
  - Tedarikçileri ve nakliye firmalarını
   ## 2.Ne sıklıkla oluyor ?
  - Ayda işleme alınan 300 faturadan yaklaşıl 20-30 tanesinde hata tespit ediliyor
   ## 3.Zararı ne ?
  - Faturanın düzeltilmesi yaklaşık 2-3 hafta sürebiliyor
  - Bu süreçte 40-50 bin TL civarında taşıyıcıya fazladan para ödenebiliyor
  - Müşteri kayıpları yaşanmaktadır
  - Yasal itiraz süresinin kaçırılması da iade ve düzeltme süreçlerini zorlaştırabilmektedir
  ## 4.Şu an nasıl kontrol ediliyor ?
  - Faturalar manuel olarak kontrol edilmektedir.
  - Faturaların doğruluğu şu an konşimento ve tevkifat belgeleriyle teyit edilmektedir
 ## 5.Proje başarılı olursa ne değişecek ?
  - Hatalı faturalar ödeme yapılmadan önce tespit edilecek
  - Maddi kayıplar azalacaktır
  - Yasal itiraz süresinin takibi kolaylaşacaktır
  - Manuel kontrol sistemi en aza düşürülerek çalışanlara kolaylık ve vakit kazandıracaktır
## 6. Riskler
- `karsilastirma.csv` dosyasını şimdilik örnek verilerle tarafımdan hazırlanmıştır. Şu an şirkette bu verileri operasyon alıyor fakat doğrudan muhsabeye aktaran kimse yok.

**Öngörülen çözüm:**  Anlaşmalı fiyatların operasyon departmanına e-posta veya sözleşme yoluyla ulaşması sonrasında ortak bir fiyat listesinde tutulması, yetkili kişiler tarafından güncellenmesi ve muhasebe departmanının bu listeye erişebilmesi planlanmaktadır. Böylece farklı kişilerin ayrı Excel dosyaları kullanmasından kaynaklanan tutarsızlıkların önüne geçilmesi hedeflenmektedir.

## Hata türü               Kontrol kuralı
. Mükerrer fatura   -->    Gelen faturanın firma adı ve fatura numarası daha önce kaydedilmiiş faturalarla karşılaştırılır
. Yanlış ek ücret   -->    Faturadaki bu konuyla ilgili destekleyici belgeler ve operasyon kayıtlarıyla karşılaştırılır
. Yanlış konteyner boyutu --> Faturadaki boyutlar konşimento ve taşıma kayıtlarıyla karşılaştırılır
. Yanlış taşıma ücreti ---> Faturadaki taşıma ücreti, anlaşmalı fiyat tarifesi ve taşıma kayıtlarıyla karşılaştırılır
. KDV/tevkifat hatası ---> Faturadaki KDV ve tevkifat tutarları, ilgili oranlar ve hesaplama bilgileriyle karşılaştırılır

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
    - Sisteme girilen konteyner boyutu , rezervasyon belgesindeki konteyner bilgisiyle karşılaştırılmalıdır. Uyuşma olmuyorsa sistem uyarı vermelidir 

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
        

# SÖZLÜK
## 1. Bir sevkiyatta kimlerden fatura gelir?

- **Gemi hattı:** Yükün deniz yoluyla taşınmasını sağlayan taşıyıcı firmadır.Deniz taşımacılığı hizmeti karşılığında navlun ücreti ve sözleşmeye bağlı ek hizmetler için şirkete fatura gönderir.
- **Liman/terminal işletmesi:** Konteyner elleçleme, terminal, depolama gibi hizmetler için fatura gönderebilir.
- **Yurt içi nakliyeci:** Konteynerin limana götürülmesi veya limandan alınarak  müşteriye taşınması için fatura gönderebilir.
- **Diğer hizmet sağlayıcılar:** Gümrük müşaviri, depo veya sigorta şirketi gibi firmalar da hizmetlerine göre fatura gönderebilir.
- **Navlun:** Bir yükün bir yerden başka bir yere taşınması için ödenen ücrettir.
- **THC (Terminal Handling Charge / Terminal Elleçleme Ücreti):** denizyolu taşımacılığında konteynerlerin liman sahası içinde elleçlenmesi (indirme, bindirme, saha taşıması ve istifleme) için alınan ek ücrettir. BAF ise  (Bunker Adjustment Factor) gemi yakıtı fiyatındaki değişimleri dengelemek için alınan yakıt ek ücretidir.
- **20'lik konteyner:** Genellikle 20 feet uzunluğunda olan ve daha küçük hacimli yükler için kullanılan konteynerdir.
- **40'lık konteyner:** 20'lik konteynere göre daha uzun ve daha fazla yük kapasitesi sağlayan konteynerdir.
- **Döviz kuru:** Yabancı bir para biriminin Türk lirası karşılığını gösteren değerdir.
- **KDV:** Mal veya hizmet alımında hesaplanan katma değer vergisidir.
- **Tevkifat:** Verginin belirli bir kısmının alıcı tarafından kesilerek vergi dairesine ödenmesidir.
- **İade faturası:** Daha önce yapılan bir satışın tamamen veya kısmen geri alınması durumunda düzenlenen faturadır.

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


# Fatura İtiraz Süresi ve Hukuki Esaslar

## 1. Yasal Süre ve Başlangıcı
* **İtiraz Süresi:** 6102 sayılı Türk Ticaret Kanunu'nun (TTK) 21/2. maddesi uyarınca fatura itiraz süresi **8 gündür**.
* **Sürenin Başlangıcı:** 8 günlük süre **faturanın düzenlenme (fatura) tarihinden değil**, faturanın alıcıya fiilen ulaştığı (**tebliğ/teslim alındığı**) tarihten itibaren başlar. 
* **Hesaplama:** Faturanın teslim alındığı gün hesaba katılmaz; süre ertesi gün işlemeye başlar ve 8. günün sonunda dolar. Son gün resmi tatile denk gelirse süre takip eden ilk iş gününe uzar.
* **İspat Yükü:** Faturanın alıcıya ne zaman ulaştığını ispat yükü, faturayı düzenleyen tarafa aittir.

## 2. Fatura Türüne Göre İtiraz Yöntemleri
İtirazın geçerli ve ispatlanabilir olması için kanunda belirtilen usullere uyulmalıdır:

* **Kâğıt Fatura ve Temel e-Fatura:** TTK m. 18/3 uyarınca; noter aracılığıyla, iadeli taahhütlü mektupla, telgrafla veya güvenli elektronik imza kullanılarak Kayıtlı Elektronik Posta (KEP) sistemi üzerinden itiraz edilir. Ayrıca GİB e-Fatura İptal/İtiraz Portalı üzerinden elektronik bildirim yapılabilir.
* **Ticari e-Fatura:** 8 gün içinde e-Fatura uygulaması/özel entegratör sistemi üzerinden doğrudan **"Ret"** yanıtı verilerek itiraz edilebilir. (Alternatif olarak harici yollardan da itiraz mümkündür.)
* **e-Arşiv Fatura:** Alıcıya iletildiği tarihten itibaren 8 gün içinde KEP/noter gibi harici yollarla itiraz edilir ve satıcı tarafından sistemden iptali sağlanır.

> **Not:** Tek başına *iade faturası* kesmek, Yargıtay içtihatlarına göre faturaya itiraz yerine geçmez; mutlaka süresi içinde usulüne uygun itiraz bildirimi yapılmalıdır.

## 3. Süre İçinde İtiraz Edilmemesinin Sonuçları
* **İçeriğin Kabulü (Karine):** 8 gün içinde itiraz edilmezse faturanın olağan içeriği (miktar, birim fiyat, tutar vb.) alıcı tarafından kabul edilmiş sayılır.
* **İspat Yükünün Değişmesi:** Uyuşmazlık durumunda faturanın gerçeği yansıtmadığını ispatlama yükümlülüğü alıcıya geçer.
* **İstisnalar:** Süresinde itiraz edilmemesi tek başına hiç var olmayan bir borcu veya mal/hizmet teslimini kesinleştirmez; ayrıca sözleşmede yer almayan *vade farkı* gibi olağan dışı kayıtlar itiraz edilmese dahi kabul edilmiş sayılmaz.



  ## 2.Gün-Görüşme Hazırlığı
  - Paydaş görüşmesi için sorular hazırlandı.
  - Sorular mevcut süreç, hatalar ve hataların zararları olmak üzere üç gruba ayrıldı.

## Ölçüm Sonuçları

Güncel test verisi `faturalar.csv` içinde 24 fatura satırı ve firma + fatura numarasına göre 23 farklı fatura kimliği içerir. Ödeme durumu sayıları satır bazında **21 Ödendi, 1 Bekliyor ve 2 Ödenmedi** şeklindedir. Bağımsız geçmiş örneklemi `gecmis-faturalar.csv` ile kontrol edildiğinde 1 geçmiş ödeme uyarısı dahil beklenen toplam 16 bulgudur. FirmaA/F001 tek mükerrer fatura kimliğidir; aynı kimlik hem geçmişte ödenmiş hem de yüklenen CSV'de iki kez bulunduğundan bir geçmiş uyarısı ve bir normal mükerrer bulgusu üretir. Fiyat, KDV ve toplam kontrollerinde tolerans 1 TL; tevkifat tutarında 0,01 TL, tevkifat oranında 0,0001'dir.

| Kontrol kuralı | Beklenen bulgu |
|---|---:|
| Mükerrer fatura (geçmişte ödendi) | 1 |
| Olası mükerrer konteyner | 1 |
| Mükerrer fatura | 1 |
| Konteyner boyutu | 1 |
| Taşıma ücreti | 2 |
| Ek ücret | 1 |
| KDV oranı | 1 |
| KDV tutarı | 1 |
| Tevkifat oranı | 3 |
| Tevkifat tutarı | 3 |
| Fatura toplamı | 1 |
| **Toplam bulgu** | **16** |

F005'in konteyner boyutu geçersiz olduğundan fiyat kontrolleri atlanır. F007, F015 ve F019 kara faturalarının KDV dahil bedeli yeni test fiyatlarıyla 12.000 TL eşiğini aşar; proje kuralına göre beklenen tevkifat oranı 0,2'dir. Bu kayıtlarda oran ve tutar kasıtlı olarak yanlış bırakıldığı için her biri iki tevkifat bulgusu üretir. F002 ve F011'de tevkifat doğru hesaplanmıştır. F021'in 0,50 TL fiyat farkı 1 TL tolerans içinde kalır ve hata oluşturmaz. Ayrıntılı bulgular ve yeni KDV/tevkifat hesapları `beklenen-hatalar.md` içindedir.

Geçmiş fatura kontrolü firma adı ve fatura numarasını birlikte eşleştirir; geçmiş kaydın `odeme_durumu` değeri yalnızca tam olarak `Ödendi` ise ve yeni yüklemede aynı firma+numara varsa uyarı verir. `Bekliyor`, `Ödenmedi` ve boş değerler uyarı üretmez; eşleşmeyen geçmiş kayıtlar da bulgu oluşturmaz. Testte yalnızca FirmaA/F001 geçmişte ödenmiştir ve yüklenen dosyada eşleşir. FirmaA/F022 bekliyor, FirmaA/F023 ve FirmaB/F001 ödenmemiştir. FirmaGecmis/ARSIV-001 ödenmiş bir geçmiş kaydı olmasına rağmen yüklenen dosyada eşleşmesi olmadığından uyarı üretmez. Normal CSV mükerrerliği ve geçmiş ödeme uyarısı ayrı bulgu türleridir.

Bu veri setindeki fiyat farkı toplamı 7.500 TL'dir: F007 ek ücretinde 2.500 TL, F012 taşıma ücretinde 2.500 TL ve F015 taşıma ücretinde 2.500 TL. Bu tutara mükerrer fatura riski dahil değildir. FirmaA/F001'in fazladan kopyası için olası mükerrer ödeme riski 840 TL olarak ayrı değerlendirilir. Uygulamadaki tüm parasal bulgular da eklendiğinde seçili bulgulara bağlı toplam fazla ödeme 10.230 TL olur.

`faturalar-hatasiz-test.csv`, geçmiş kayıtta `Bekliyor` durumundaki FirmaA/F022 için mükerrer uyarısı verilmemesini ve hatasız sonuç mesajını doğrulayan ayrı, tek kayıtlı test dosyasıdır; 24 satırlık veri setine dahil değildir. Tam test dosyasında 8 farklı fatura kimliği hatalı, 15 kimlik sorunsuzdur; tekrar eden FirmaA/F001 iki satır olsa da tek mükerrer kimlik olarak sayılır.

## 3. Gün: Özet Kartları ve Fazla Ödeme

Sonuç ekranında **Kontrol Sonuçları** ve **Hatalı Faturalar** ayrı bölümlerdir. Tüm yüklenen faturalar, fatura numarası, firma adı, fatura tarihi ve ödeme durumu ile başlangıçta kapalı bir açılır listede gösterilir. Bu listede sorunsuz faturalar da bulunur. **Hatalı Faturalar** bölümü yalnızca kontrol kurallarının hata veya olası hata bulgularını gösterir; ödeme durumunun `Bekliyor` ya da `Ödenmedi` olması tek başına bulgu değildir. Geçmişte tam olarak `Ödendi` durumundaki eşleşme mevcut mükerrer fatura uyarısını üretmeye devam eder.

Özet kartları, firma ve hata türü filtreleriyle birlikte güncellenir. Filtrelenmiş tablo ve kartlar aynı görünür bulgu kümesini kullanır. Birden fazla bulgusu olan fatura, hatalı fatura sayısında firma adı + fatura numarasından oluşan tek kimlikle sayılır. Kontrol edilen fatura sayısı da aynı kimlik kuralıyla hesaplanır; tekrarlanan CSV satırları tek fatura kimliği sayılır. Firma filtresi tek başına seçildiğinde o firmadaki tüm farklı fatura kimlikleri kapsanır. Hata türü filtresi seçildiğinde yalnızca bu türde görünür bulgusu bulunan farklı fatura kimlikleri kapsanır. Birleşik firma ve hata türü filtresi her iki koşulu birlikte uygular.

Toplam fazla ödeme yalnızca görünür, parasal etkili bulgulardan hesaplanır:

- **Mükerrer fatura:** Her fazladan kopya için o kopyanın tam `fatura_toplami` tutarı eklenir. Aynı fatura kimliğinin birden fazla fazladan kopyası varsa her biri ayrı ayrı sayılır. Örneğin 840 TL'lik bir mükerrer kopya 840 TL risk oluşturur.
- **Taşıma ücreti ve ek ücret:** Yalnızca fatura tutarının karşılaştırma fiyatını aşan pozitif farkı sayılır: `max(0, faturadaki tutar - beklenen tutar)`. Fatura toplamının tamamı fiyat hatası olarak sayılmaz.
- **KDV ve tevkifat:** Fazla ödemeye neden olan pozitif farklar dikkate alınır. KDV/toplam kontrolleri aynı etkiyi tekrar saymamak için kodun yedek kontrol kuralına tabidir.
- **Fatura toplamı:** Aynı faturada fiyat veya vergi farkı zaten hesaba katılmışsa ikinci kez eklenmez.
- **Konteyner boyutu ve olası mükerrer konteyner:** Parasal tutar belirlenemediğinden fazla ödeme toplamına eklenmez.

Bu test verisinde fiyat farkları 7.500 TL, mükerrer kopya riski ayrı olarak 840 TL'dir. Vergi farkları da dahil edildiğinde uygulamanın gösterdiği toplam fazla ödeme 10.230 TL olur. Görüşmede bildirilen aylık 40.000–50.000 TL tahmini yüklenen test faturalarından hesaplanmaz ve sonuç ekranında gösterilmez.

## 4. Gün: Filtrelenmiş Hataları CSV Olarak İndirme

“Hatalı faturaları indir (CSV)” düğmesi, o anda bulgu tablosunda görünen satırları dışa aktarır; firma, hata türü ve arama filtreleri indirme içeriğine uygulanır. Dosya adı `hatali-faturalar-YYYY-MM-DD.csv` biçimindedir. Sütunlar fatura no, firma, hata türü, beklenen, faturadaki, fark ve nakliyeciye ödenecek tutardır. Ödenecek tutar, fatura toplamından tevkifat tutarının çıkarılmasıyla bulunur.

CSV UTF-8 kodlamasıyla ve başında UTF-8 BOM (`EF BB BF`) olacak şekilde üretilir. BOM, Excel'in dosyayı UTF-8 olarak algılamasına yardımcı olur. BOM bulunmayan UTF-8 CSV, Excel'in bölgesel ayarına göre ANSI kodlamasıyla yorumlanabilir; bu durumda `ş`, `ğ` ve `ı` gibi Türkçe karakterler bozuk görünebilir. Alanlar noktalı virgülle ayrılır; bu, Türkçe bölgesel ayarlarda Excel'in CSV sütunlarını doğru ayırmasını sağlar.

## Gizlilik ve Veri Güvenliği

- Kullanıcının seçtiği fatura CSV dosyası, `fatura-kontrol.js` içinde `dosya.text()` ile okunur ve JavaScript ile tarayıcıda işlenir.
- Kod incelemesinde fatura içeriğini harici bir sunucuya gönderen bir istek bulunmamıştır. Kod, fiyat kurallarını almak için ayrıca proje içindeki `karsilastirma.csv` dosyasını `fetch()` ile okur.
- Geçmiş fatura karşılaştırması için `gecmis-faturalar.csv` dosyası da tarayıcıda okunur; bu örnek dosya gerçek şirket verisi içermez.
- Fatura verilerinde firma adları, taşıma ücretleri ve başka ticari bilgiler bulunabilir.
- Bu verilerin gereksiz yere dış sistemlere aktarılmaması, şirketin ticari gizliliğinin korunmasına yardımcı olur.

## Proje Dokümantasyonu

-Projenin analiz süreci, mevcut işleyiş, belirlenen problemler, sistem gereksinimleri hakkında ayrıntılı bilgiye aşağıdaki belgeden ulaşabilirsiniz.

* [İş Analizi ve Sistem Gereksinimleri](docs/is-analizi.md)

## Geçmişte Ödenmiş Fatura Kontrolü

`gecmis-faturalar.csv`, `firma_adi`, `fatura_no`, `fatura_tarihi` ve `odeme_durumu` sütunlarını içerir ve `faturalar.csv` dosyasından bağımsız tarihçe kaydıdır. Yeni yüklenen faturalarla yalnızca firma adı ve fatura numarası eşleşen kayıtlar değerlendirilir. Eşleşen geçmiş kaydın ödeme durumu tam olarak `Ödendi` ise uyarı gösterilir; `Bekliyor`, `Ödenmedi` ve boş durumlar ödenmiş sayılmaz. Eşleşmeyen ödenmiş bir tarihçe kaydı otomatik olarak mükerrer bulgu üretmez. Firma ve numara karşılaştırmasında baştaki/sondaki boşluklar yok sayılır ve Türkçe küçük harfe dönüştürülür.

Deneme için `faturalar.csv` dosyasını yükle: FirmaA/F001 için bir geçmişte ödenmiş uyarısı ve aynı kimliğin ikinci CSV satırı için bir normal mükerrer uyarısı beklenir. FirmaA/F021 aynı firmaya ait olsa da F001'den farklı numaralıdır ve eşleşmemelidir. FirmaA/F022 (`Bekliyor`), FirmaA/F023 (`Ödenmedi`) ve FirmaB/F001 (`Ödenmedi`) geçmişte ödenmiş uyarısı almamalıdır. Ödenmiş FirmaGecmis/ARSIV-001 yüklenen dosyayla eşleşmediği için uyarı üretmemelidir. `faturalar-hatasiz-test.csv` yalnızca bir fatura göstermeli ve sıfır hata bulgusu üretmelidir.

## Yasal İtiraz Süresi Takibi

Sonuç ekranındaki kapalı varsayılan açılır kutu, yalnızca hata veya olası hata bulunan firma+fatura numarası kimliklerini izler. Ödeme durumu tek başına takip nedeni değildir. Süre, fatura tarihinden değil CSV'deki `gelis_tarihi` takvim gününden hesaplanır; son itiraz günü geliş tarihine 8 takvim günü eklenerek bulunur. Tarihler saat dilimine çevrilmeden takvim günü seri numarasıyla karşılaştırılır.

8–4 gün `Süre devam ediyor`, 3–1 gün `Süre yaklaşıyor`, 0 gün `Son gün`, negatif değer `Süresi dolmuş` olarak gösterilir. “3 gün ve altı” özeti 0 günü de kapsar; son gün ayrı kırmızı gruptadır. `gelis_tarihi` boş veya geçersizse tarih tahmin edilmez ve ayrı eksik tarih grubunda gösterilir. Tarihler yalnızca sentetik test verisidir, gerçek şirket kayıtlarını temsil etmez.

Güncel örnekte hatalı kimlikler içinde FirmaA/F001 8 gün, FirmaC/F003 4 gün, FirmaB/F005 3 gün, FirmaC/F007 1 gün, FirmaA/F012 son gün, FirmaA/F015 süresi dolmuş, FirmaA/F018 geliş tarihi eksik, FirmaC/F019 8 gün olarak test edilir. Hatasız dosyadaki fatura takip listesine eklenmemelidir.
