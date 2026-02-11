// İstanbul nüfus verileri (2023 TÜİK verilerine göre)
const istanbulData = {
    totalPopulation: 16079036,
    malePopulation: 8012345,
    femalePopulation: 8066691,
    districts: [
        { name: "Kadıköy", population: 458638 },
        { name: "Beşiktaş", population: 178938 },
        { name: "Şişli", population: 274420 },
        { name: "Beyoğlu", population: 230526 },
        { name: "Fatih", population: 382990 },
        { name: "Üsküdar", population: 524452 },
        { name: "Maltepe", population: 497586 },
        { name: "Kartal", population: 461155 },
        { name: "Pendik", population: 698260 },
        { name: "Tuzla", population: 273608 },
        { name: "Çekmeköy", population: 273360 },
        { name: "Sancaktepe", population: 414143 },
        { name: "Sultanbeyli", population: 327798 },
        { name: "Ataşehir", population: 422594 },
        { name: "Ümraniye", population: 690193 },
        { name: "Beykoz", population: 248595 },
        { name: "Çatalca", population: 72966 },
        { name: "Silivri", population: 137861 },
        { name: "Büyükçekmece", population: 247435 },
        { name: "Avcılar", population: 436897 },
        { name: "Esenyurt", population: 957398 },
        { name: "Beylikdüzü", population: 365572 },
        { name: "Küçükçekmece", population: 792821 },
        { name: "Başakşehir", population: 469924 },
        { name: "Sultangazi", population: 537488 },
        { name: "Gaziosmanpaşa", population: 482553 },
        { name: "Eyüpsultan", population: 400513 },
        { name: "Bayrampaşa", population: 269481 },
        { name: "Esenler", population: 444561 },
        { name: "Bağcılar", population: 737206 },
        { name: "Güngören", population: 280299 },
        { name: "Zeytinburnu", population: 293574 },
        { name: "Bakırköy", population: 220974 },
        { name: "Bahçelievler", population: 598454 },
        { name: "Küçükköy", population: 792821 },
        { name: "Kağıthane", population: 437026 },
        { name: "Sarıyer", population: 344159 }
    ]
};

// Pendik detaylı verileri
const pendikData = {
    name: "Pendik",
    population: 698260,
    malePopulation: 348000,
    femalePopulation: 350260,
    area: "220.5 km²",
    density: "3167 kişi/km²",
    neighborhoods: 25,
    yearEstablished: 1987,
    features: [
        "Sabiha Gökçen Havalimanı",
        "Pendik Marina",
        "Pendik Sahil",
        "Pendik Ormanı",
        "Pendik Üniversitesi",
        "Pendik Devlet Hastanesi"
    ],
    transportation: [
        "Marmaray",
        "Metro",
        "Otobüs hatları",
        "Minibüs hatları"
    ],
    economy: [
        "Sanayi bölgesi",
        "Ticaret merkezi",
        "Turizm",
        "Eğitim kurumları"
    ]
};

// Kartal detaylı verileri
const kartalData = {
    name: "Kartal",
    population: 461155,
    malePopulation: 230000,
    femalePopulation: 231155,
    area: "147.5 km²",
    density: "3126 kişi/km²",
    neighborhoods: 20,
    yearEstablished: 1947,
    features: [
        "Kartal Sahil",
        "Kartal Merkez",
        "Kartal Meydanı",
        "Kartal Kültür Merkezi",
        "Kartal Devlet Hastanesi",
        "Kartal Belediyesi"
    ],
    transportation: [
        "Marmaray",
        "Metro",
        "Otobüs hatları",
        "Minibüs hatları"
    ],
    economy: [
        "Sanayi bölgesi",
        "Ticaret merkezi",
        "Hizmet sektörü",
        "Eğitim kurumları"
    ]
};

// Sayfa yüklendiğinde çalışacak fonksiyon
document.addEventListener('DOMContentLoaded', function() {
    // İlk yüklemede verileri göster
    loadData();
    
    // Tab değişikliklerini dinle
    document.querySelectorAll('[data-bs-toggle="tab"]').forEach(tab => {
        tab.addEventListener('shown.bs.tab', function (e) {
            if (e.target.id === 'pendik-kartal-tab') {
                // Tab görünür olduktan sonra grafiği oluştur
                setTimeout(() => {
                    createPendikKartalChart();
                }, 100);
            }
        });
    });
});

// Verileri yükle ve göster
function loadData() {
    // İstatistik kartlarını güncelle
    updateStatistics();
    
    // Grafikleri oluştur
    createPopulationChart();
    createDistrictChart();
    
    // Yükleme animasyonu
    showLoadingAnimation();
}

// İstatistik kartlarını güncelle
function updateStatistics() {
    document.getElementById('totalPopulation').textContent = formatNumber(istanbulData.totalPopulation);
    document.getElementById('malePopulation').textContent = formatNumber(istanbulData.malePopulation);
    document.getElementById('femalePopulation').textContent = formatNumber(istanbulData.femalePopulation);
}

// Sayıları formatla (binlik ayırıcı ile)
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Nüfus dağılımı pasta grafiği
function createPopulationChart() {
    const canvas = document.getElementById('populationChart');
    if (!canvas) {
        console.warn('Population chart canvas bulunamadı');
        return;
    }
    
    // Eğer grafik zaten oluşturulmuşsa, önce yok et
    if (window.populationChartInstance) {
        window.populationChartInstance.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    
    window.populationChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Erkek', 'Kadın'],
            datasets: [{
                data: [istanbulData.malePopulation, istanbulData.femalePopulation],
                backgroundColor: [
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(255, 99, 132, 0.8)'
                ],
                borderColor: [
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 99, 132, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: {
                            size: 14
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const value = context.parsed;
                            const percentage = ((value / istanbulData.totalPopulation) * 100).toFixed(1);
                            return `${context.label}: ${formatNumber(value)} (%${percentage})`;
                        }
                    }
                }
            }
        }
    });
}

// İlçe bazında nüfus çubuk grafiği (en kalabalık 10 ilçe)
function createDistrictChart() {
    const canvas = document.getElementById('districtChart');
    if (!canvas) {
        console.warn('District chart canvas bulunamadı');
        return;
    }
    
    // Eğer grafik zaten oluşturulmuşsa, önce yok et
    if (window.districtChartInstance) {
        window.districtChartInstance.destroy();
    }
    
    const sortedDistricts = istanbulData.districts
        .sort((a, b) => b.population - a.population)
        .slice(0, 10);
    
    const ctx = canvas.getContext('2d');
    
    window.districtChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: sortedDistricts.map(d => d.name),
            datasets: [{
                label: 'Nüfus',
                data: sortedDistricts.map(d => d.population),
                backgroundColor: 'rgba(102, 126, 234, 0.8)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Nüfus: ${formatNumber(context.parsed.y)}`;
                        }
                    }
                }
            }
        }
    });
}

// Pendik-Kartal karşılaştırma grafiği
function createPendikKartalChart() {
    const canvas = document.getElementById('pendikKartalChart');
    if (!canvas) {
        console.warn('Pendik-Kartal chart canvas bulunamadı');
        return;
    }
    
    // Eğer grafik zaten oluşturulmuşsa, önce yok et
    if (window.pendikKartalChartInstance) {
        window.pendikKartalChartInstance.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    
    window.pendikKartalChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Nüfus', 'Erkek Nüfusu', 'Kadın Nüfusu', 'Nüfus Yoğunluğu (kişi/km²)'],
            datasets: [
                {
                    label: 'Pendik',
                    data: [
                        pendikData.population,
                        pendikData.malePopulation,
                        pendikData.femalePopulation,
                        parseInt(pendikData.density.replace(' kişi/km²', ''))
                    ],
                    backgroundColor: 'rgba(54, 162, 235, 0.8)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Kartal',
                    data: [
                        kartalData.population,
                        kartalData.malePopulation,
                        kartalData.femalePopulation,
                        parseInt(kartalData.density.replace(' kişi/km²', ''))
                    ],
                    backgroundColor: 'rgba(255, 99, 132, 0.8)',
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${formatNumber(context.parsed.y)}`;
                        }
                    }
                }
            }
        }
    });
}

// Pendik sayfasına yönlendir
function showPendikDetails() {
    window.location.href = 'pendik.html';
}

// Kartal sayfasına yönlendir
function showKartalDetails() {
    window.location.href = 'kartal.html';
}

// Yükleme animasyonu
function showLoadingAnimation() {
    const button = document.querySelector('.btn-custom');
    const originalText = button.innerHTML;
    
    button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Yükleniyor...';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
        
        // Başarı mesajı göster
        showNotification('Veriler başarıyla yüklendi!', 'success');
    }, 2000);
}

// Bildirim göster
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // 3 saniye sonra otomatik kaldır
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

// Smooth scroll için
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}); 