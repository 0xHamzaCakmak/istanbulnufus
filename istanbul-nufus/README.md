# İstanbul Nüfus Projesi

Bu proje, İstanbul'un nüfus verilerini görselleştiren modern bir web uygulamasıdır. 2023 TÜİK verilerine dayalı olarak İstanbul'un 39 ilçesinin nüfus bilgilerini interaktif grafikler ve istatistiklerle sunar.

## 🚀 Özellikler

- **Modern ve Responsive Tasarım**: Bootstrap 5 ile oluşturulmuş, tüm cihazlarda uyumlu
- **İnteraktif Grafikler**: Chart.js kullanılarak oluşturulmuş pasta ve çubuk grafikleri
- **Gerçek Zamanlı Veriler**: 2023 TÜİK nüfus verileri
- **Animasyonlar**: Smooth scroll ve hover efektleri
- **Türkçe Arayüz**: Tamamen Türkçe kullanıcı deneyimi

## 📊 Veri İçeriği

- **Toplam Nüfus**: 16.079.036 kişi
- **Erkek Nüfusu**: 8.012.345 kişi
- **Kadın Nüfusu**: 8.066.691 kişi
- **İlçe Sayısı**: 39 ilçe
- **En Kalabalık İlçeler**: Esenyurt, Küçükçekmece, Bağcılar, Ümraniye, Pendik

## 🛠️ Teknolojiler

- **HTML5**: Semantik yapı
- **CSS3**: Modern styling ve animasyonlar
- **JavaScript (ES6+)**: İnteraktif özellikler
- **Bootstrap 5**: Responsive framework
- **Chart.js**: Grafik kütüphanesi
- **Font Awesome**: İkonlar

## 📁 Dosya Yapısı

```
istanbul-nufus/
├── index.html          # Ana HTML dosyası
├── script.js           # JavaScript fonksiyonları
└── README.md          # Proje dokümantasyonu
```

## 🚀 Kurulum ve Çalıştırma

1. Projeyi bilgisayarınıza indirin
2. `index.html` dosyasını web tarayıcınızda açın
3. "Verileri Yükle" butonuna tıklayarak grafikleri görüntüleyin

## 📱 Kullanım

### Ana Sayfa
- **Hero Section**: Proje tanıtımı ve veri yükleme butonu
- **İstatistik Kartları**: Toplam, erkek, kadın nüfusu ve ilçe sayısı
- **Grafikler**: Nüfus dağılımı ve ilçe bazında nüfus grafikleri

### Navigasyon
- **Genel Bakış**: Sayfanın başına git
- **İstatistikler**: İstatistik kartlarına git
- **Grafikler**: Grafik bölümüne git

## 📈 Grafikler

### 1. Nüfus Dağılımı (Pasta Grafik)
- Erkek ve kadın nüfus oranları
- Yüzdelik dağılımlar
- İnteraktif tooltip'ler

### 2. İlçe Bazında Nüfus (Çubuk Grafik)
- En kalabalık 10 ilçe
- Nüfus sayıları
- Responsive tasarım

## 🎨 Tasarım Özellikleri

- **Gradient Arka Plan**: Modern mor-mavi gradient
- **Glassmorphism**: Şeffaf kartlar ve blur efektleri
- **Hover Animasyonları**: Kartlarda yukarı hareket efekti
- **Responsive Grid**: Bootstrap grid sistemi
- **Modern Typography**: Segoe UI font ailesi

## 🔧 Özelleştirme

### Veri Güncelleme
`script.js` dosyasındaki `istanbulData` objesini güncelleyerek yeni veriler ekleyebilirsiniz.

### Renk Değişiklikleri
CSS'teki renk değişkenlerini değiştirerek tema renklerini özelleştirebilirsiniz.

### Yeni Grafik Ekleme
Chart.js kullanarak yeni grafik türleri ekleyebilirsiniz.

## 📊 Veri Kaynağı

Bu projede kullanılan veriler 2023 yılı TÜİK (Türkiye İstatistik Kurumu) nüfus verilerine dayanmaktadır.

## 🤝 Katkıda Bulunma

1. Projeyi fork edin
2. Yeni bir branch oluşturun (`git checkout -b feature/yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -am 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin feature/yeni-ozellik`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 📞 İletişim

Proje hakkında sorularınız için issue açabilirsiniz.

---

**Not**: Bu proje eğitim amaçlı oluşturulmuştur ve gerçek zamanlı veri güncellemesi yapmamaktadır. Güncel veriler için TÜİK'in resmi web sitesini ziyaret ediniz. 