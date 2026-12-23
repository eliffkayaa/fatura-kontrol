# Fatura Kontrol Sistemi

GÜEM Lojistik’e gelen faturaları belirlenen kurallara göre kontrol ederek olası hataları ve fazla ödemeleri tespit eden, yasal itiraz sürelerini takip eden bir sistemdir.

**Canlı Demo:** https://fatura-kontrol-silk.vercel.app/fatura.html

![Fatura Kontrol Sistemi](web-fotografıı.png)


## SORUN

GÜEM Lojistik ile yapılan görüşmede paylaşılan bilgilere göre:

| Veri | Değer |
|---|---:|
| Aylık gelen fatura | 300 |
| Aylık hatalı fatura | 20-30 |
| Hatalı faturaların düzeltilme süresi | 2-3 hafta |
| Aylık tahmini fazla ödeme | 40.000-50.000 TL |

**Not:** Bu değerler şirketle yapılan görüşmede paylaşılan tahmini verilerdir. Projede kullanılan test verileri gerçek şirket faturalarını temsil etmemektedir.

## Mevcut Süreç ve Hata Noktaları

GÜEM Lojistik'te fatura kontrolleri ağırlıklı olarak manuel yapılmaktadır. Gelen faturaların doğruluğu konşimento ve tevkifat belgeleriyle karşılaştırılarak kontrol edilmektedir.

Anlaşmalı taşıma fiyatları çoğunlukla e-posta yoluyla gelen fiyat tekliflerinden, bazı büyük firmalarda ise yıllık sözleşmelerden alınmaktadır. Fiyatları operasyon departmanı takip etmektedir. Ancak bu fiyatların muhasebeye düzenli ve ortak bir kaynak üzerinden aktarılmasını sağlayan bir sistem bulunmamaktadır. Operasyondaki çalışanlar kendi Excel dosyalarını güncelleyebilmektedir.

Bu durum, operasyon ve muhasebe arasında bilgi farklılıklarına ve güncel olmayan fiyatların kullanılmasına neden olabilmektedir. Manuel kontroller sırasında bazı hataların gözden kaçması da fazla ödeme riskini artırmaktadır.
## Fatura Kontrol Kuralları

Sistem, yüklenen faturaları aşağıdaki kurallara göre kontrol eder:

1. **Mükerrer Fatura Kontrolü:** Aynı firmaya ait aynı fatura numarasının daha önce kaydedilip kaydedilmediğini kontrol eder.

2. **Olası Mükerrer Konteyner Kontrolü:** Aynı konteyner numarasının birden fazla faturada bulunması durumunda uyarı verir.

3. **Taşıma Ücreti Kontrolü:** Faturadaki taşıma ücretini, firma ve taşıma bilgilerine göre belirlenen karşılaştırma fiyatıyla kontrol eder.

4. **Ek Ücret Kontrolü:** Faturadaki ek ücretleri karşılaştırma dosyasındaki beklenen değerlerle kontrol eder.

5. **Konteyner Boyutu Kontrolü:** Faturadaki konteyner boyutunun tanımlı fiyat listesinde bulunup bulunmadığını kontrol eder.

6. **KDV Kontrolü:** Faturadaki KDV oranını ve hesaplanan KDV tutarını kontrol eder.

7. **Tevkifat Kontrolü:** Belirlenen işlem türü ve oranlara göre tevkifat oranını ve tutarını kontrol eder.

8. **Fatura Toplamı Kontrolü:** Taşıma ücreti, ek ücret ve vergi tutarlarının fatura toplamıyla uyumlu olup olmadığını kontrol eder.

9. **Geçmiş Fatura Kontrolü:** Yeni faturayı geçmiş fatura kayıtlarıyla karşılaştırarak daha önce ödenmiş bir faturanın tekrar yüklenip yüklenmediğini kontrol eder.

10. **Yasal İtiraz Süresi Takibi:** Faturanın şirkete ulaşma tarihini esas alarak 8 günlük itiraz süresini takip eder.

## 5. Ölçüm ve Kabul Testleri

Sistemin doğru çalışıp çalışmadığını değerlendirmek için örnek fatura verileri hazırlanmıştır.

Testlerde kullanılan dosyalar:

- `faturalar.csv`: Kontrol edilecek örnek faturaları içerir.
- `karsilastirma.csv`: Firma, taşıma türü ve konteyner boyutuna göre beklenen fiyatları içerir.
- `gecmis-faturalar.csv`: Geçmiş fatura ve ödeme kayıtlarını içerir.
- `beklenen-hatalar.md`: Testlerde tespit edilmesi beklenen hataları listeler.

### Test Sonuçları

Ana test dosyasında 24 fatura satırı ve 23 farklı firma-fatura numarası bulunmaktadır. Test senaryolarında toplam 16 hata bulgusu beklenmektedir.

| Kontrol | Beklenen bulgu |
|---|---:|
| Geçmişte ödenmiş mükerrer fatura | 1 |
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
| **Toplam** | **16** |

Test verilerinde fiyat farklarından kaynaklanan fazla ödeme 7.500 TL olarak hesaplanmıştır. Uygulamadaki diğer parasal bulgularla birlikte toplam 10.230 TL'lik tutar gösterilmektedir.

**Not:** Bu tutarlar yalnızca projede kullanılan örnek test verilerine aittir. Şirket görüşmesinde belirtilen aylık 40.000-50.000 TL tahmini fazla ödeme tutarıyla karıştırılmamalıdır.

## Mevcut Sistemin Gerçek Şirkette Kullanılmasının Önündeki Engeller

Geliştirilen sistem, fatura kontrol sürecini dijitalleştirmek için temel işlevleri sunmaktadır. Gerçek şirket ortamına uyarlanabilmesi için aşağıdaki geliştirmelere ihtiyaç vardır.

- **Gerçek şirket verilerinin sisteme aktarılması:** Projede örnek CSV dosyaları kullanılmaktadır. Gerçek faturalar, firma bilgileri ve geçmiş ödeme kayıtları henüz sisteme entegre edilmemiştir.
- **Fiyat bilgilerinin güncelliği:** Karşılaştırma fiyatları örnek bir CSV dosyasında tutulmaktadır. Şirketin operasyon departmanından alınan onaylı ve güncel fiyatların sisteme aktarılması gerekir.
- **Manuel dosya yükleme:** Faturalar sisteme dosya yüklenerek kontrol edilmektedir. Şirketin kullandığı sistemlerden otomatik veri alınmamaktadır.
- **ERP ve veri tabanı entegrasyonu:** Sistem henüz şirketin muhasebe ve operasyon altyapısıyla bağlantılı değildir.
- **Kullanıcı ve yetki yönetimi:** Gerçek kullanım için çalışanların yetkilerine göre erişebileceği bir kullanıcı sistemi bulunmamaktadır.
- **Test ve doğrulama:** Sistem örnek verilerle test edilmiştir. Gerçek faturalar üzerinde muhasebe ve operasyon ekipleriyle kapsamlı testler yapılmalıdır.
- **Vergi kontrollerinin kapsamı:** KDV ve tevkifat kontrolleri projede belirlenen kurallara göre yapılmaktadır. Gerçek işlemlerdeki tüm mevzuat ve istisnaları kapsadığı henüz doğrulanmamıştır.

Bu eksikliklerin giderilmesiyle sistemin şirketin mevcut fatura kontrol sürecine uyarlanması ve çalışanlara destek sağlayan bir kontrol aracı olarak kullanılması hedeflenmektedir.

## Yapay Zekâ Kullanımı

Projede yapay zekâ, sistemin tasarımı ve kontrol kuralları belirlendikten sonra kodlama sürecine destek olması amacıyla kullanılmıştır.

Yapay zekâdan aşağıdaki konularda yararlanılmıştır:

- Belirlenen gereksinimlere uygun kodların oluşturulması ve geliştirilmesi.
- JavaScript kodlarının açıklanması ve kullanılan yapıların anlaşılması.
- Kodlama sırasında karşılaşılan hataların tespit edilmesi ve çözüm önerilerinin değerlendirilmesi.
- Arayüz tasarımının geliştirilmesi ve kullanıcı deneyiminin iyileştirilmesi.
- Test sonuçlarının değerlendirilmesi ve proje dokümantasyonunun düzenlenmesi.

Yapay zekâ tarafından sunulan kod ve öneriler doğrudan kabul edilmemiş; proje gereksinimleri ve hazırlanan test verileri doğrultusunda kontrol edilmiştir. Yapay zekâ bu projede karar verici değil, geliştirme sürecini destekleyen bir yardımcı olarak kullanılmıştır.

**Yapay Zekâ Kullanımında Karşılaşılan Hatalar**:Yapay zekâdan yazılım geliştirme ve hata ayıklama sürecinde destek aldım. Ancak verdiği her cevabın doğru olmadığını gördüm.

- Bazen mevcut kodu ve dosya yapısını yeterince incelemeden çözüm önerdi.
- İstenen tasarımı tam olarak anlamadığı durumlarda gereksiz veya istenmeyen kod değişiklikleri önerdi.
- Bazı hata tespitlerinde mevcut kodu yanlış yorumlayarak aslında doğru olan bölümlerin değiştirilmesini önerdi.
- README düzenlemesi sırasında Markdown görsel ekleme kodunun hatalı olduğunu söyledi. Ancak kodu tekrar kontrol ettiğimde görsel ekleme işaretinin zaten bulunduğunu fark ettim.

Bu süreçte yapay zekânın önerilerini doğrudan uygulamak yerine kodu kendim kontrol etmenin, test etmenin ve verilen önerinin gerçekten sorunu çözüp çözmediğini doğrulamanın önemli olduğunu öğrendim.

## 8. Ne Öğrendim?

Bu proje sayesinde yalnızca yazılım geliştirme konusunda değil, bir iş problemini analiz etme ve çözüm sürecini yönetme konusunda da deneyim kazandım.

Proje sürecinde:

- Gerçek bir iş problemini anlamayı, doğru sorular sorarak ihtiyaçları belirlemeyi ve iş sürecini analiz etmeyi öğrendim.
- Belirlenen ihtiyaçlara uygun bir sistem tasarlamayı ve sistemi aşamalara ayırarak geliştirmeyi deneyimledim.
- HTML, CSS ve JavaScript kullanarak işlevsel bir web uygulaması geliştirme becerilerimi ilerlettim.
- Fatura kontrol kurallarını belirlemeyi, bu kuralları koda aktarmayı ve test verileriyle sonuçları doğrulamayı öğrendim.
- Yapay zekâyı yalnızca kod yazdırmak için değil, fikir geliştirmek, kodları anlamak ve sorunları çözmek için doğru şekilde kullanmanın önemini gördüm.
- Yapay zekâ destekli araçları bir yazılım geliştirme sürecine nasıl dahil edebileceğimi deneyimledim.
- Bir projeyi planlama, geliştirme, test etme ve dokümante etme aşamalarını bir bütün olarak yönetme konusunda deneyim kazandım.

Bu proje, bir yazılım geliştirirken yalnızca kod yazmanın yeterli olmadığını; öncelikle problemi anlamak, doğru çözümü tasarlamak ve geliştirilen sistemi test etmek gerektiğini görmemi sağladı.

### Proje Akış Şeması

![Fatura Ödeme Akış Şeması](https://raw.githubusercontent.com/eliffkayaa/fatura-kontrol/main/docs/fatura-odeme-akis-semasi.png)

[Draw.io Kaynağını Düzenle](docs/fatura-odeme-akis-semasi.drawio)

## Kabul Testi: 1. Ölçüm

**Test Tarihi:** 20.12.2026

**Test Dosyası:** `kabul-testi-faturalar.csv`

Test, mevcut kod üzerinde herhangi bir değişiklik yapılmadan gerçekleştirilmiştir.

### Kabul testi :1.ölçüm

| Ölçüm | Sonuç |
|---|---:|
| Kontrol edilen toplam fatura | 22 |
| Hatalı fatura | 12 |
| Hatasız fatura | 10 |
| Tespit edilen hata bulgusu | 17 |
| Tespit edilen fazla ödeme | 2.342 TL |

### 2. Test Sırasında Gözlemlenen Durumlar

- K112 faturası mükerrer fatura olarak tespit edilmiştir.
- Küçük harfli `k112` kaydı sonuç tablosunda ayrı bir satır olarak gösterilmemiştir.
- K104 faturasında ek ücret hatası tespit edilmiştir.
- K105 ve K108 faturalarında taşıma ücreti farklılıkları tespit edilmiştir.
- K106 ve K107 faturalarında tevkifat farklılıkları tespit edilmiştir.
- K111 faturasında KDV tutarı ve fatura toplamı farklılıkları tespit edilmiştir.
- K118 faturasında KDV oranı, KDV tutarı ve fatura toplamı farklılıkları tespit edilmiştir.
- K120 faturasında fiyat kuralı bulunamadığı tespit edilmiştir.

### 3. İlk Ölçüm Değerlendirmesi

Sistem, 22 faturanın 12 tanesini hatalı, 10 tanesini hatasız olarak sınıflandırmıştır. Toplam 17 hata bulgusu oluşturmuş ve 2.342 TL fazla ödeme tespit etmiştir.

K112 ve k112 kayıtlarının ayrı gösterilmemesi, ilk ölçümde gözlemlenen bir durum olarak kaydedilmiştir.

### Kabul Testi: 2. Ölçüm

Test, ilk ölçümde kullanılan aynı kabul testi dosyası (`kabul-testi-faturalar.csv`) ile gerçekleştirilmiştir. İlk ölçüm sonrasında belirlenen sorunlara yönelik kod düzenlemeleri uygulanmıştır.


| Ölçüm | Sonuç |
|---|---:|
| Kontrol edilen toplam fatura | 22 |
| Hatalı fatura | 12 |
| Hatasız fatura | 10 |
| Tespit edilen hata bulgusu | 17 |
| Tespit edilen fazla ödeme | 24.002 TL |


**Beklenen sonuç:** 12 hatalı fatura ve 24.002 TL fazla ödeme.

### 2. Ölçüm Değerlendirmesi

İkinci ölçüm sonuçları, ilk ölçüm sonuçlarıyla karşılaştırılarak değerlendirilmiştir.

- K112 ve k112 kayıtlarının aynı fatura olarak değerlendirilmesi kontrol edilmiştir.
- K109 faturasında konteyner boyutu fiyat listesinde bulunmadığı için sistem fatura toplamını da kontrol edemedi


### İlk Testte Fark Ettiğim Eksikler

İlk testi yaptıktan sonra sistemin bazı yerlerde doğru çalışmadığını fark gördüm. Hatalı faturaları buluyordu ama fazla ödeme hesaplamasında eksikler vardı.

- K112 ve k112 aynı fatura olmasına rağmen sistem bunları hesaplama yaparken iki ayrı fatura gibi görüyordu. Bu yüzden fazla ödeme tutarı eksik çıkıyordu.Küçük harf duyarsızlığı vardı
- K109 faturasında konteyner boyutu fiyat listesinde olmadığı için sistem toplam tutarı da kontrol etmiyordu.
- K109'da konteyner boyutu 20 olarak yazılması gerekirken 20 TL şeklinde görünüyordu. Çünkü 20 burada ücret değil, konteyner boyutuydu.
- Son Günü Gelen kartında 1 fatura görünüyordu ama karta bastığımda fatura listesi boş açılıyordu. Sonradan sayım ve listeleme tarafında farklı anahtarlar kullanıldığını fark ettim.






