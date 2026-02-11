// Pendik Mahalle Verileri
const pendikMahalleData = {
    "Ahmet Yesevi": {
        nufus: 28450,
        gida: 180,
        sanayi: 95,
        perakende: 320,
        hizmet: 280,
        hizliTicaret: 850,
        kargo: 420,
        yuzolcumu: 8.5
    },
    "Bahçelievler": {
        nufus: 32180,
        gida: 210,
        sanayi: 120,
        perakende: 380,
        hizmet: 320,
        hizliTicaret: 960,
        kargo: 480,
        yuzolcumu: 9.2
    },
    "Batı": {
        nufus: 25670,
        gida: 165,
        sanayi: 85,
        perakende: 290,
        hizmet: 250,
        hizliTicaret: 770,
        kargo: 380,
        yuzolcumu: 7.8
    },
    "Çınardere": {
        nufus: 19840,
        gida: 125,
        sanayi: 65,
        perakende: 220,
        hizmet: 180,
        hizliTicaret: 595,
        kargo: 295,
        yuzolcumu: 6.1
    },
    "Doğu": {
        nufus: 22350,
        gida: 145,
        sanayi: 75,
        perakende: 260,
        hizmet: 220,
        hizliTicaret: 670,
        kargo: 335,
        yuzolcumu: 6.8
    },
    "Dumlupınar": {
        nufus: 35920,
        gida: 230,
        sanayi: 140,
        perakende: 420,
        hizmet: 380,
        hizliTicaret: 1078,
        kargo: 539,
        yuzolcumu: 11.0
    },
    "Ertuğrul Gazi": {
        nufus: 29650,
        gida: 185,
        sanayi: 110,
        perakende: 340,
        hizmet: 290,
        hizliTicaret: 890,
        kargo: 445,
        yuzolcumu: 9.1
    },
    "Fatih": {
        nufus: 38750,
        gida: 250,
        sanayi: 160,
        perakende: 480,
        hizmet: 420,
        hizliTicaret: 1163,
        kargo: 581,
        yuzolcumu: 11.8
    },
    "Fevzi Çakmak": {
        nufus: 26380,
        gida: 170,
        sanayi: 90,
        perakende: 310,
        hizmet: 270,
        hizliTicaret: 791,
        kargo: 396,
        yuzolcumu: 8.0
    },
    "Güllübağlar": {
        nufus: 24120,
        gida: 155,
        sanayi: 80,
        perakende: 280,
        hizmet: 240,
        hizliTicaret: 724,
        kargo: 362,
        yuzolcumu: 7.3
    },
    "Güzelyalı": {
        nufus: 31450,
        gida: 200,
        sanayi: 125,
        perakende: 360,
        hizmet: 310,
        hizliTicaret: 944,
        kargo: 472,
        yuzolcumu: 9.6
    },
    "Harmandere": {
        nufus: 18750,
        gida: 115,
        sanayi: 60,
        perakende: 200,
        hizmet: 170,
        hizliTicaret: 563,
        kargo: 281,
        yuzolcumu: 5.7
    },
    "Kavakpınar": {
        nufus: 27890,
        gida: 175,
        sanayi: 100,
        perakende: 320,
        hizmet: 280,
        hizliTicaret: 837,
        kargo: 418,
        yuzolcumu: 8.5
    },
    "Kaynarca": {
        nufus: 33240,
        gida: 215,
        sanayi: 135,
        perakende: 390,
        hizmet: 340,
        hizliTicaret: 997,
        kargo: 498,
        yuzolcumu: 10.1
    },
    "Kurtköy": {
        nufus: 42180,
        gida: 270,
        sanayi: 180,
        perakende: 520,
        hizmet: 460,
        hizliTicaret: 1265,
        kargo: 633,
        yuzolcumu: 12.8
    },
    "Orhangazi": {
        nufus: 30560,
        gida: 195,
        sanayi: 120,
        perakende: 350,
        hizmet: 300,
        hizliTicaret: 917,
        kargo: 458,
        yuzolcumu: 9.3
    },
    "Ramazanoğlu": {
        nufus: 21430,
        gida: 140,
        sanayi: 75,
        perakende: 250,
        hizmet: 210,
        hizliTicaret: 643,
        kargo: 321,
        yuzolcumu: 6.5
    },
    "Sanayi": {
        nufus: 15670,
        gida: 95,
        sanayi: 280,
        perakende: 180,
        hizmet: 150,
        hizliTicaret: 470,
        kargo: 235,
        yuzolcumu: 4.8
    },
    "Sapanbağları": {
        nufus: 23890,
        gida: 155,
        sanayi: 85,
        perakende: 270,
        hizmet: 230,
        hizliTicaret: 717,
        kargo: 358,
        yuzolcumu: 7.3
    },
    "Sülüntepe": {
        nufus: 26750,
        gida: 170,
        sanayi: 95,
        perakende: 300,
        hizmet: 260,
        hizliTicaret: 803,
        kargo: 401,
        yuzolcumu: 8.2
    },
    "Velibaba": {
        nufus: 34120,
        gida: 220,
        sanayi: 140,
        perakende: 400,
        hizmet: 350,
        hizliTicaret: 1024,
        kargo: 512,
        yuzolcumu: 10.4
    },
    "Yayalar": {
        nufus: 20180,
        gida: 130,
        sanayi: 70,
        perakende: 230,
        hizmet: 190,
        hizliTicaret: 605,
        kargo: 303,
        yuzolcumu: 6.2
    },
    "Yenişehir": {
        nufus: 36890,
        gida: 240,
        sanayi: 155,
        perakende: 440,
        hizmet: 380,
        hizliTicaret: 1107,
        kargo: 553,
        yuzolcumu: 11.2
    },
    "Yenişehir Merkez": {
        nufus: 28450,
        gida: 185,
        sanayi: 110,
        perakende: 330,
        hizmet: 290,
        hizliTicaret: 854,
        kargo: 427,
        yuzolcumu: 8.7
    }
};

// Kartal Mahalle Verileri
const kartalMahalleData = {
    "Atalar": {
        nufus: 24350,
        gida: 155,
        sanayi: 85,
        perakende: 280,
        hizmet: 240,
        hizliTicaret: 731,
        kargo: 365,
        yuzolcumu: 7.4
    },
    "Cevizli": {
        nufus: 28670,
        gida: 185,
        sanayi: 110,
        perakende: 320,
        hizmet: 280,
        hizliTicaret: 860,
        kargo: 430,
        yuzolcumu: 8.7
    },
    "Cumhuriyet": {
        nufus: 32180,
        gida: 210,
        sanayi: 130,
        perakende: 380,
        hizmet: 340,
        hizliTicaret: 965,
        kargo: 483,
        yuzolcumu: 9.8
    },
    "Çavuşoğlu": {
        nufus: 19450,
        gida: 125,
        sanayi: 75,
        perakende: 220,
        hizmet: 180,
        hizliTicaret: 584,
        kargo: 292,
        yuzolcumu: 5.9
    },
    "Esentepe": {
        nufus: 26890,
        gida: 175,
        sanayi: 105,
        perakende: 310,
        hizmet: 270,
        hizliTicaret: 807,
        kargo: 403,
        yuzolcumu: 8.2
    },
    "Gümüşpınar": {
        nufus: 22340,
        gida: 145,
        sanayi: 85,
        perakende: 260,
        hizmet: 220,
        hizliTicaret: 670,
        kargo: 335,
        yuzolcumu: 6.8
    },
    "Hürriyet": {
        nufus: 35120,
        gida: 230,
        sanayi: 140,
        perakende: 420,
        hizmet: 380,
        hizliTicaret: 1054,
        kargo: 527,
        yuzolcumu: 10.7
    },
    "Karlık": {
        nufus: 18750,
        gida: 120,
        sanayi: 70,
        perakende: 200,
        hizmet: 170,
        hizliTicaret: 563,
        kargo: 281,
        yuzolcumu: 5.7
    },
    "Kartal": {
        nufus: 38450,
        gida: 250,
        sanayi: 160,
        perakende: 480,
        hizmet: 420,
        hizliTicaret: 1154,
        kargo: 577,
        yuzolcumu: 11.7
    },
    "Orhantepe": {
        nufus: 25670,
        gida: 165,
        sanayi: 95,
        perakende: 290,
        hizmet: 250,
        hizliTicaret: 770,
        kargo: 385,
        yuzolcumu: 7.8
    },
    "Petrol-İş": {
        nufus: 21890,
        gida: 140,
        sanayi: 80,
        perakende: 240,
        hizmet: 200,
        hizliTicaret: 657,
        kargo: 328,
        yuzolcumu: 6.6
    },
    "Soğanlık": {
        nufus: 29340,
        gida: 190,
        sanayi: 115,
        perakende: 340,
        hizmet: 300,
        hizliTicaret: 880,
        kargo: 440,
        yuzolcumu: 8.9
    },
    "Topselvi": {
        nufus: 23120,
        gida: 150,
        sanayi: 90,
        perakende: 270,
        hizmet: 230,
        hizliTicaret: 694,
        kargo: 347,
        yuzolcumu: 7.0
    },
    "Uğur Mumcu": {
        nufus: 27890,
        gida: 180,
        sanayi: 110,
        perakende: 320,
        hizmet: 280,
        hizliTicaret: 837,
        kargo: 418,
        yuzolcumu: 8.5
    },
    "Yakacık": {
        nufus: 31450,
        gida: 205,
        sanayi: 125,
        perakende: 370,
        hizmet: 330,
        hizliTicaret: 944,
        kargo: 472,
        yuzolcumu: 9.6
    },
    "Yalı": {
        nufus: 20180,
        gida: 130,
        sanayi: 75,
        perakende: 230,
        hizmet: 190,
        hizliTicaret: 605,
        kargo: 303,
        yuzolcumu: 6.1
    },
    "Yunus": {
        nufus: 25340,
        gida: 165,
        sanayi: 95,
        perakende: 290,
        hizmet: 250,
        hizliTicaret: 760,
        kargo: 380,
        yuzolcumu: 7.7
    },
    "Yukarı": {
        nufus: 22670,
        gida: 145,
        sanayi: 85,
        perakende: 260,
        hizmet: 220,
        hizliTicaret: 680,
        kargo: 340,
        yuzolcumu: 6.9
    }
};

// Mahalle kartlarını güncelleme fonksiyonu
function updateMahalleCards() {
    // Pendik mahalle kartlarını güncelle
    Object.keys(pendikMahalleData).forEach(mahalleAdi => {
        const data = pendikMahalleData[mahalleAdi];
        const card = document.querySelector(`[data-mahalle="${mahalleAdi}"]`);
        if (card) {
            const hizliTicaretEl = card.querySelector('.hizli-ticaret');
            const kargoEl = card.querySelector('.kargo');
            const yuzolcumuEl = card.querySelector('.yuzolcumu');
            
            if (hizliTicaretEl) hizliTicaretEl.textContent = data.hizliTicaret;
            if (kargoEl) kargoEl.textContent = data.kargo;
            if (yuzolcumuEl) yuzolcumuEl.textContent = data.yuzolcumu;
        }
    });

    // Kartal mahalle kartlarını güncelle
    Object.keys(kartalMahalleData).forEach(mahalleAdi => {
        const data = kartalMahalleData[mahalleAdi];
        const card = document.querySelector(`[data-mahalle="${mahalleAdi}"]`);
        if (card) {
            const hizliTicaretEl = card.querySelector('.hizli-ticaret');
            const kargoEl = card.querySelector('.kargo');
            const yuzolcumuEl = card.querySelector('.yuzolcumu');
            
            if (hizliTicaretEl) hizliTicaretEl.textContent = data.hizliTicaret;
            if (kargoEl) kargoEl.textContent = data.kargo;
            if (yuzolcumuEl) yuzolcumuEl.textContent = data.yuzolcumu;
        }
    });
}

// Sayfa yüklendiğinde çalıştır
document.addEventListener('DOMContentLoaded', updateMahalleCards); 