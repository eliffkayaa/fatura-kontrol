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
- `karsilastirma.csv` dosyasını proje kapsamında ben hazırladım. Gerçek hayatta bu fiyat listesi hangi departmandan temin edilecek? Güncel fiyatları kim hazırlayacak ve kim güncelleyecek?

**Öngörülen çözüm:** Fiyat listesinin satın alma ve operasyon departmanlarından temin edilmesi, yetkili kişiler tarafından güncellenmesi ve muhasebenin ortak bir sistem üzerinden bu listeye erişmesi planlanmaktadır. Bu süreç şirketle görüşülerek netleştirilmelidir.

## Hata türü               Kontrol kuralı
. Mükerrer fatura   -->    Gelen faturanın firma adı ve fatura numarası daha önce kaydedilmiiş faturalarla karşılaştırılır
. Yanlış ek ücret   -->    Faturadaki bu konuyla ilgili destekleyici belgeler ve operasyon kayıtlarıyla karşılaştırılır
. Yanlış konteyner boyutu --> Faturadaki boyutlar konşimento ve taşıma kayıtlarıyla karşılaştırılır
. Yanlış taşıma ücreti ---> Faturadaki taşıma ücreti, anlaşmalı fiyat tarifesi ve taşıma kayıtlarıyla karşılaştırılır
. KDV/tevkifat hatası ---> Faturadaki KDV ve tevkifat tutarları, ilgili oranlar ve hesaplama bilgileriyle karşılaştırılır

# SÖZLÜK
## 1. Bir sevkiyatta kimlerden fatura gelir?

- **Gemi hattı:** Deniz navlunu , THC yakıt veya diğer taşıma  ek hizmetleri için fatura gönderebilir.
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

  ## 2.Gün-Görüşme Hazırlığı
  - Paydaş görüşmesi için sorular hazırlandı.
  - Sorular mevcut süreç, hatalar ve hataların zararları olmak üzere üç gruba ayrıldı.
  
