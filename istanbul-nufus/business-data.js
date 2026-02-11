// Yetiş+ Çarşı İş Geliştirme Verileri

// Saha Personeli Bilgileri
const sahaPersoneli = {
    "Pendik Saha 1": {
        isim: "Pendik Saha 1",
        bolge: "Pendik Merkez, Kurtköy, Yenişehir",
        mahalleler: ["Pendik Merkez", "Kurtköy", "Yenişehir", "Fatih", "Ertuğrul Gazi", "Güzelyalı", "Fevzi Çakmak", "Güllübağlar", "Batı", "Doğu", "Yenişehir Merkez", "Ahmet Yesevi"],
        gunlukHedef: 12,
        haftalikHedef: 5,
        oncelik: "Yüksek"
    },
    "Pendik Saha 2": {
        isim: "Pendik Saha 2",
        bolge: "Pendik Sanayi, Kaynarca, Velibaba",
        mahalleler: ["Pendik Sanayi", "Kaynarca", "Velibaba", "Dumlupınar", "Orhangazi", "Sülüntepe", "Sapanbağları", "Yayalar", "Çınardere", "Harmandere", "Ramazanoğlu", "Sanayi"],
        gunlukHedef: 12,
        haftalikHedef: 5,
        oncelik: "Yüksek"
    },
    "Kartal Saha 1": {
        isim: "Kartal Saha 1",
        bolge: "Kartal Merkez, Hürriyet, Cumhuriyet",
        mahalleler: ["Kartal Merkez", "Hürriyet", "Cumhuriyet", "Kartal", "Cevizli", "Esentepe", "Çavuşoğlu", "Karlık", "Topselvi", "Uğur Mumcu"],
        gunlukHedef: 12,
        haftalikHedef: 5,
        oncelik: "Orta"
    },
    "Kartal Saha 2": {
        isim: "Kartal Saha 2",
        bolge: "Kartal Sahil, Soğanlık, Yakacık",
        mahalleler: ["Kartal Sahil", "Soğanlık", "Yakacık", "Atalar", "Gümüşpınar", "Yalı", "Orhantepe", "Petrol-İş", "Yunus", "Yukarı"],
        gunlukHedef: 12,
        haftalikHedef: 5,
        oncelik: "Orta"
    }
};

// Haftalık Planlama Verileri
const haftalikPlanlama = {
    "Temmuz 2. Hafta": {
        tarih: "8-14 Temmuz 2024",
        oncelik: "Yüksek",
        hedefler: {
            ziyaret: 200,
            kayit: 50, // %25 oranında
            basariOrani: 25
        },
        sahaGorevleri: {
            "Pendik Saha 1": ["Pendik Merkez", "Kurtköy"],
            "Pendik Saha 2": ["Pendik Sanayi", "Kaynarca"],
            "Kartal Saha 1": ["Kartal Merkez", "Hürriyet"],
            "Kartal Saha 2": ["Kartal Sahil", "Soğanlık"]
        }
    },
    "Temmuz 3. Hafta": {
        tarih: "15-21 Temmuz 2024",
        oncelik: "Yüksek",
        hedefler: {
            ziyaret: 200,
            kayit: 50, // %25 oranında
            basariOrani: 25
        },
        sahaGorevleri: {
            "Pendik Saha 1": ["Yenişehir", "Fatih"],
            "Pendik Saha 2": ["Velibaba", "Dumlupınar"],
            "Kartal Saha 1": ["Cumhuriyet", "Kartal"],
            "Kartal Saha 2": ["Yakacık", "Atalar"]
        }
    },
    "Temmuz 4. Hafta": {
        tarih: "22-28 Temmuz 2024",
        oncelik: "Orta",
        hedefler: {
            ziyaret: 200,
            kayit: 50, // %25 oranında
            basariOrani: 25
        },
        sahaGorevleri: {
            "Pendik Saha 1": ["Ertuğrul Gazi", "Güzelyalı"],
            "Pendik Saha 2": ["Orhangazi", "Sülüntepe"],
            "Kartal Saha 1": ["Cevizli", "Esentepe"],
            "Kartal Saha 2": ["Gümüşpınar", "Yalı"]
        }
    },
    "Ağustos 1. Hafta": {
        tarih: "29 Temmuz-4 Ağustos 2024",
        oncelik: "Orta",
        hedefler: {
            ziyaret: 150, // Haftalık 150, aylık 600
            kayit: 37.5, // %25 oranında
            basariOrani: 25
        },
        sahaGorevleri: {
            "Pendik Saha 1": ["Fevzi Çakmak", "Güllübağlar"],
            "Pendik Saha 2": ["Sapanbağları", "Yayalar"],
            "Kartal Saha 1": ["Çavuşoğlu", "Karlık"],
            "Kartal Saha 2": ["Orhantepe", "Petrol-İş"]
        }
    },
    "Ağustos 2. Hafta": {
        tarih: "5-11 Ağustos 2024",
        oncelik: "Orta",
        hedefler: {
            ziyaret: 150, // Haftalık 150, aylık 600
            kayit: 37.5, // %25 oranında
            basariOrani: 25
        },
        sahaGorevleri: {
            "Pendik Saha 1": ["Batı", "Doğu"],
            "Pendik Saha 2": ["Çınardere", "Harmandere"],
            "Kartal Saha 1": ["Topselvi", "Uğur Mumcu"],
            "Kartal Saha 2": ["Yunus", "Yukarı"]
        }
    },
    "Ağustos 3. Hafta": {
        tarih: "12-18 Ağustos 2024",
        oncelik: "Düşük",
        hedefler: {
            ziyaret: 150, // Haftalık 150, aylık 600
            kayit: 37.5, // %25 oranında
            basariOrani: 25
        },
        sahaGorevleri: {
            "Pendik Saha 1": ["Yenişehir Merkez", "Ahmet Yesevi"],
            "Pendik Saha 2": ["Ramazanoğlu", "Sanayi"],
            "Kartal Saha 1": "Tüm mahalleler tekrar",
            "Kartal Saha 2": "Tüm mahalleler tekrar"
        }
    },
    "Ağustos 4. Hafta": {
        tarih: "19-25 Ağustos 2024",
        oncelik: "Düşük",
        hedefler: {
            ziyaret: 150, // Haftalık 150, aylık 600
            kayit: 37.5, // %25 oranında
            basariOrani: 25
        },
        sahaGorevleri: {
            "Pendik Saha 1": "Tüm mahalleler tekrar",
            "Pendik Saha 2": "Tüm mahalleler tekrar",
            "Kartal Saha 1": "Tüm mahalleler tekrar",
            "Kartal Saha 2": "Tüm mahalleler tekrar"
        }
    },
    "Eylül 1. Hafta": {
        tarih: "26 Ağustos-1 Eylül 2024",
        oncelik: "Düşük",
        hedefler: {
            ziyaret: 150, // Haftalık 150, aylık 600
            kayit: 37.5, // %25 oranında
            basariOrani: 25
        },
        sahaGorevleri: {
            "Pendik Saha 1": "Tüm mahalleler tekrar",
            "Pendik Saha 2": "Tüm mahalleler tekrar",
            "Kartal Saha 1": "Tüm mahalleler tekrar",
            "Kartal Saha 2": "Tüm mahalleler tekrar"
        }
    },
    "Eylül 2. Hafta": {
        tarih: "2-8 Eylül 2024",
        oncelik: "Düşük",
        hedefler: {
            ziyaret: 150, // Haftalık 150, aylık 600
            kayit: 37.5, // %25 oranında
            basariOrani: 25
        },
        sahaGorevleri: {
            "Pendik Saha 1": "Tüm mahalleler tekrar",
            "Pendik Saha 2": "Tüm mahalleler tekrar",
            "Kartal Saha 1": "Tüm mahalleler tekrar",
            "Kartal Saha 2": "Tüm mahalleler tekrar"
        }
    },
    "Eylül 3. Hafta": {
        tarih: "9-15 Eylül 2024",
        oncelik: "Düşük",
        hedefler: {
            ziyaret: 150, // Haftalık 150, aylık 600
            kayit: 37.5, // %25 oranında
            basariOrani: 25
        },
        sahaGorevleri: {
            "Tüm Ekipler": "Konsolidasyon ve optimizasyon"
        }
    },
    "Eylül 4. Hafta": {
        tarih: "16-22 Eylül 2024",
        oncelik: "Düşük",
        hedefler: {
            ziyaret: 150, // Haftalık 150, aylık 600
            kayit: 37.5, // %25 oranında
            basariOrani: 25
        },
        sahaGorevleri: {
            "Tüm Ekipler": "Son optimizasyon ve raporlama"
        }
    }
};

// Mahalle Bazlı İş Yeri Yoğunluğu
const mahalleIsYeriYogunlugu = {
    // Pendik Mahalleleri - Yüksek Yoğunluk
    "Pendik Merkez": { yogunluk: "Yüksek", isYeriSayisi: 2800, oncelik: 1 },
    "Kurtköy": { yogunluk: "Yüksek", isYeriSayisi: 1800, oncelik: 2 },
    "Yenişehir": { yogunluk: "Yüksek", isYeriSayisi: 1650, oncelik: 3 },
    "Fatih": { yogunluk: "Yüksek", isYeriSayisi: 1550, oncelik: 4 },
    "Pendik Sanayi": { yogunluk: "Yüksek", isYeriSayisi: 1200, oncelik: 5 },
    "Kaynarca": { yogunluk: "Yüksek", isYeriSayisi: 1450, oncelik: 6 },
    
    // Pendik Mahalleleri - Orta Yoğunluk
    "Velibaba": { yogunluk: "Orta", isYeriSayisi: 1200, oncelik: 7 },
    "Dumlupınar": { yogunluk: "Orta", isYeriSayisi: 1100, oncelik: 8 },
    "Ertuğrul Gazi": { yogunluk: "Orta", isYeriSayisi: 1050, oncelik: 9 },
    "Güzelyalı": { yogunluk: "Orta", isYeriSayisi: 1000, oncelik: 10 },
    "Orhangazi": { yogunluk: "Orta", isYeriSayisi: 950, oncelik: 11 },
    "Sülüntepe": { yogunluk: "Orta", isYeriSayisi: 900, oncelik: 12 },
    
    // Pendik Mahalleleri - Düşük Yoğunluk
    "Fevzi Çakmak": { yogunluk: "Düşük", isYeriSayisi: 800, oncelik: 13 },
    "Güllübağlar": { yogunluk: "Düşük", isYeriSayisi: 750, oncelik: 14 },
    "Sapanbağları": { yogunluk: "Düşük", isYeriSayisi: 700, oncelik: 15 },
    "Yayalar": { yogunluk: "Düşük", isYeriSayisi: 650, oncelik: 16 },
    "Batı": { yogunluk: "Düşük", isYeriSayisi: 600, oncelik: 17 },
    "Doğu": { yogunluk: "Düşük", isYeriSayisi: 550, oncelik: 18 },
    "Çınardere": { yogunluk: "Düşük", isYeriSayisi: 500, oncelik: 19 },
    "Harmandere": { yogunluk: "Düşük", isYeriSayisi: 450, oncelik: 20 },
    "Yenişehir Merkez": { yogunluk: "Düşük", isYeriSayisi: 400, oncelik: 21 },
    "Ahmet Yesevi": { yogunluk: "Düşük", isYeriSayisi: 350, oncelik: 22 },
    "Ramazanoğlu": { yogunluk: "Düşük", isYeriSayisi: 300, oncelik: 23 },
    "Sanayi": { yogunluk: "Düşük", isYeriSayisi: 250, oncelik: 24 },
    
    // Kartal Mahalleleri - Yüksek Yoğunluk
    "Kartal Merkez": { yogunluk: "Yüksek", isYeriSayisi: 2200, oncelik: 1 },
    "Hürriyet": { yogunluk: "Yüksek", isYeriSayisi: 1800, oncelik: 2 },
    "Cumhuriyet": { yogunluk: "Yüksek", isYeriSayisi: 1600, oncelik: 3 },
    "Kartal": { yogunluk: "Yüksek", isYeriSayisi: 1500, oncelik: 4 },
    "Kartal Sahil": { yogunluk: "Yüksek", isYeriSayisi: 680, oncelik: 5 },
    "Soğanlık": { yogunluk: "Yüksek", isYeriSayisi: 1200, oncelik: 6 },
    
    // Kartal Mahalleleri - Orta Yoğunluk
    "Yakacık": { yogunluk: "Orta", isYeriSayisi: 1100, oncelik: 7 },
    "Atalar": { yogunluk: "Orta", isYeriSayisi: 1000, oncelik: 8 },
    "Cevizli": { yogunluk: "Orta", isYeriSayisi: 950, oncelik: 9 },
    "Esentepe": { yogunluk: "Orta", isYeriSayisi: 900, oncelik: 10 },
    "Gümüşpınar": { yogunluk: "Orta", isYeriSayisi: 850, oncelik: 11 },
    "Yalı": { yogunluk: "Orta", isYeriSayisi: 800, oncelik: 12 },
    
    // Kartal Mahalleleri - Düşük Yoğunluk
    "Orhantepe": { yogunluk: "Düşük", isYeriSayisi: 750, oncelik: 13 },
    "Petrol-İş": { yogunluk: "Düşük", isYeriSayisi: 700, oncelik: 14 },
    "Topselvi": { yogunluk: "Düşük", isYeriSayisi: 650, oncelik: 15 },
    "Uğur Mumcu": { yogunluk: "Düşük", isYeriSayisi: 600, oncelik: 16 },
    "Çavuşoğlu": { yogunluk: "Düşük", isYeriSayisi: 550, oncelik: 17 },
    "Karlık": { yogunluk: "Düşük", isYeriSayisi: 500, oncelik: 18 },
    "Yunus": { yogunluk: "Düşük", isYeriSayisi: 450, oncelik: 19 },
    "Yukarı": { yogunluk: "Düşük", isYeriSayisi: 400, oncelik: 20 }
};

// Kurye İhtiyaç Hesaplama
const kuryeHesaplama = {
    gunlukKapasite: 37, // 35-40 arası ortalama
    haftalikCalisma: 6,
    aylikCalisma: 24,
    yedekKapasite: 0.2, // %20
    
    hesaplaKuryeIhtiyaci: function(gunlukSiparis) {
        const gerekliKurye = Math.ceil(gunlukSiparis / this.gunlukKapasite);
        const yedekKurye = Math.ceil(gerekliKurye * this.yedekKapasite);
        return gerekliKurye + yedekKurye;
    },
    
    aylikProjeksiyon: {
        "1. Ay": { gunlukSiparis: 200, kuryeIhtiyaci: 7 },
        "2. Ay": { gunlukSiparis: 600, kuryeIhtiyaci: 12 },
        "3. Ay": { gunlukSiparis: 1200, kuryeIhtiyaci: 18 }
    }
};

// Gelir Projeksiyonu
const gelirProjeksiyonu = {
    ortalamaKomisyon: 0.15, // %15
    ortalamaSiparisTutari: 30, // ₺30
    
    hesaplaAylikGelir: function(isYeriSayisi, ortalamaGunlukSiparis) {
        const aylikSiparis = isYeriSayisi * ortalamaGunlukSiparis * 30; // 30 gün
        const toplamCiro = aylikSiparis * this.ortalamaSiparisTutari;
        return toplamCiro * this.ortalamaKomisyon;
    },
    
    aylikHedefler: {
        "1. Ay": { isYeri: 750, gunlukSiparis: 50, gelir: 168750 }, // %25 oranında 750 iş yeri
        "2. Ay": { isYeri: 1125, gunlukSiparis: 100, gelir: 506250 }, // %25 oranında 1125 iş yeri
        "3. Ay": { isYeri: 1500, gunlukSiparis: 200, gelir: 1350000 } // %25 oranında 1500 iş yeri
    }
};

// Performans Takip Metrikleri
const performansMetrikleri = {
    gunlukHedefler: {
        ziyaret: 10,
        kayit: 2.5, // %25 oranında
        basariOrani: 0.25 // %25
    },
    
    haftalikHedefler: {
        ziyaret: 50,
        kayit: 12.5, // %25 oranında
        basariOrani: 0.25
    },
    
    aylikHedefler: {
        ziyaret: 200,
        kayit: 50, // %25 oranında
        basariOrani: 0.25
    }
};

// Dijital Üyelik Hedefleri
const dijitalUyelikHedefleri = {
    "Ağustos": {
        hedef: 50,
        aciklama: "Dijital ortamda üye olmak isteyen işyerleri",
        kaynak: "Web sitesi, sosyal medya, reklamlar"
    },
    "Eylül": {
        hedef: 100,
        aciklama: "Dijital ortamda üye olmak isteyen işyerleri",
        kaynak: "Web sitesi, sosyal medya, reklamlar, referanslar"
    }
};

// Export fonksiyonları
window.businessData = {
    sahaPersoneli,
    haftalikPlanlama,
    mahalleIsYeriYogunlugu,
    kuryeHesaplama,
    gelirProjeksiyonu,
    performansMetrikleri,
    dijitalUyelikHedefleri
}; 