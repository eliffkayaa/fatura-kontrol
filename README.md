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
- `karsilastirma.csv` dosyasını şimdilik örnek verilerle tarafımdan hazırlanmıştır. Gerçek kullanımda anlaşmalı firmalardan alınan güncel fiyatlar satın alma veya operasyon departmanı tarafından muhasebe sorumlusuna iletilecektir. Muhasebe sorumlusu bu fiyat listesini kontrol ederek fatura denetiminde kullanacaktır. 

**Öngörülen çözüm:** Fiyat listesinin satın alma ve operasyon departmanlarından temin edilmesi, yetkili kişiler tarafından güncellenmesi ve muhasebenin ortak bir sistem üzerinden bu listeye erişmesi planlanmaktadır. Bu süreç şirketle görüşülerek netleştirilmelidir.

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

F002'nin KDV dahil faturası 12.600 TL ile 2026'daki 12.000 TL sınırını aşar. KDV 2.100 TL ve tevkifat oranı `0.2` olduğunda tevkifat `2.100 × 0.2 = 420 TL`; nakliyeciye ödenecek tutar `12.600 − 420 = 12.180 TL` olur. Tutarlar kuruşa yuvarlanır.

### Kaynaklar

1. **Kapsam ve oran:** [GİB KDV Genel Uygulama Tebliği, I/C-2.1.3.2.11](https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=MEVZUAT_TEBLIGLER%2FUNIVERSAL%2F2026%2Fkdv_genteb.pdf#page=37) — yük taşımacılığı için 2/10, kapsam ve kargo/alt yüklenici koşulları.
2. **KDV dahil alt sınır:** Aynı Tebliğ, I/C-2.1.3.4.1 ve devamı (aynı [GİB Tebliğ metni](https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=MEVZUAT_TEBLIGLER%2FUNIVERSAL%2F2026%2Fkdv_genteb.pdf)) — işlem KDV dahil bedeli VUK 232 sınırını aşmadığında tevkifat yok; aşarsa bedelin tamamı dikkate alınır.
3. **2026 tutarı:** [GİB Vergi Usul Kanunu Genel Tebliği Sıra No. 588](https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=MEVZUAT_TEBLIGLER%2FUNIVERSAL%2F2025%2F213_Teblig588.pdf#page=2) — VUK 232 için 2026 fatura düzenleme sınırı 12.000 TL.
4. **Vergi sorumluluğunun kanuni dayanağı:** [3065 sayılı Katma Değer Vergisi Kanunu, madde 9](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.3065.pdf).


  ## 2.Gün-Görüşme Hazırlığı
  - Paydaş görüşmesi için sorular hazırlandı.
  - Sorular mevcut süreç, hatalar ve hataların zararları olmak üzere üç gruba ayrıldı.

## Ölçüm Sonuçları

Otomatik tarayıcı testinde 24 fatura kaydı kontrol edildi. Fiyat/KDV/toplam kontrollerinde tolerans 1 TL, tevkifat tutarında kuruş hassasiyeti (0,01 TL), tevkifat oranında 0,0001 kullanılır. Aşağıdaki sayılar `beklenen-hatalar.md` ile program bulgularının karşılaştırmasıdır.

| Kontrol kuralı | Beklenen hata sayısı | Bulunan hata sayısı | Eksik | Fazla |
|---|---:|---:|---:|---:|
| Olası mükerrer konteyner | 1 | 1 | 0 | 0 |
| Mükerrer fatura | 1 | 1 | 0 | 0 |
| Konteyner boyutu | 1 | 1 | 0 | 0 |
| Taşıma ücreti | 1 | 1 | 0 | 0 |
| Ek ücret | 1 | 1 | 0 | 0 |
| KDV oranı | 1 | 1 | 0 | 0 |
| KDV tutarı | 1 | 1 | 0 | 0 |
| Tevkifat oranı | 3 | 3 | 0 | 0 |
| Tevkifat tutarı | 3 | 3 | 0 | 0 |
| Fatura toplamı | 1 | 1 | 0 | 0 |
| **Toplam bulgu** | **14** | **14** | **0** | **0** |

F005'te geçersiz konteyner boyutu bulunduğundan fiyat karşılaştırmaları atlanır; bu nedenle ayrıca “Fiyat kuralı bulunamadı” bulgusu beklenmez. F007, F015 ve F019'un KDV dahil işlem tutarları 12.000 TL sınırının altındadır; buna rağmen tevkifat oranı ve tutarı girildiği için her birinde iki ayrı bulgu beklenir. F002 ve F011, FirmaB Kara fiyat kuralıyla uyumlu 12.600 TL'lik örneklerdir.

Güncel ölçüm, 24 faturada beklenen 14 bulgu ile kodun ürettiği 14 bulguyu karşılaştırır. Beklenen listede eksik veya fazla bulgu yoktur. F015'in toplamı 3.840 TL olduğundan toplam kontrolü geçer; ancak 12.000 TL altındaki faturaya tevkifat girildiği için tevkifat oranı ve tutarı hatalıdır. F021'deki 0,50 TL fiyat farkı mevcut 1 TL tolerans içinde kalır.

Bu 24 kayıt `faturalar.csv` dosyasındadır. `faturalar-hatasiz-test.csv`, boş sonuç mesajını denemek için hazırlanmış ayrı bir test dosyasıdır ve 24 kayda dahil değildir.

## Gizlilik ve Veri Güvenliği

- Kullanıcının seçtiği fatura CSV dosyası, `fatura-kontrol.js` içinde `dosya.text()` ile okunur ve JavaScript ile tarayıcıda işlenir.
- Kod incelemesinde fatura içeriğini harici bir sunucuya gönderen bir istek bulunmamıştır. Kod, fiyat kurallarını almak için ayrıca proje içindeki `karsilastirma.csv` dosyasını `fetch()` ile okur.
- Fatura verilerinde firma adları, taşıma ücretleri ve başka ticari bilgiler bulunabilir.
- Bu verilerin gereksiz yere dış sistemlere aktarılmaması, şirketin ticari gizliliğinin korunmasına yardımcı olur.
  
