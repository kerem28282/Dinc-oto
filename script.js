/* =====================
   TEMA (KARANLIK / AYDINLIK)
===================== */
function temaDegistir() {
  document.body.classList.toggle("dark");
}

/* =====================
   ARIZA – FİYAT – ÖNCELİK
===================== */
function arizaGoster() {
  let secim = document.getElementById("ariza").value;
  let sonucAlan = document.getElementById("arizaSonuc");
  
  let bilgiler = {
    "Araba garip ses çıkarıyor": { fiyat: "750 – 1.500 TL", oncelik: "Orta" },
    "Motor çok titriyor": { fiyat: "2.000 – 5.000 TL", oncelik: "Yüksek" },
    "Motor tekliyor": { fiyat: "1.500 – 3.500 TL", oncelik: "Yüksek" },
    "Frenlerden ses geliyor": { fiyat: "800 – 1.800 TL", oncelik: "Orta" },
    "Fren tutmuyor": { fiyat: "4.000 – 9.000 TL", oncelik: "Acil" },
    "Direksiyon titriyor": { fiyat: "1.200 – 3.000 TL", oncelik: "Orta" },
    "Araba çekişten düştü": { fiyat: "2.500 – 6.000 TL", oncelik: "Yüksek" },
    "Egzozdan siyah duman çıkıyor": { fiyat: "2.000 – 4.000 TL", oncelik: "Yüksek" },
    "Egzozdan beyaz duman çıkıyor": { fiyat: "6.000 – 15.000 TL", oncelik: "Acil" },
    "Yağ kaçırıyor": { fiyat: "1.500 – 4.500 TL", oncelik: "Yüksek" },
    "Su eksiltiyor": { fiyat: "2.000 – 6.500 TL", oncelik: "Acil" },
    "Hararet yapıyor": { fiyat: "4.000 – 10.000 TL", oncelik: "Acil" },
    "Marş basıyor ama çalışmıyor": { fiyat: "2.000 – 5.000 TL", oncelik: "Acil" },
    "Geç çalışıyor": { fiyat: "1.000 – 2.500 TL", oncelik: "Orta" },
    "Akü çabuk bitiyor": { fiyat: "1.800 – 3.500 TL", oncelik: "Orta" },
    "Vites geçişleri sert": { fiyat: "3.000 – 8.000 TL", oncelik: "Yüksek" },
    "Debriyaj kaçırıyor": { fiyat: "7.000 – 15.000 TL", oncelik: "Acil" },
    "Şanzımandan ses geliyor": { fiyat: "12.000 – 35.000 TL", oncelik: "Acil" },
    "Süspansiyon gıcırtı yapıyor": { fiyat: "2.000 – 5.000 TL", oncelik: "Orta" },
    "Klima soğutmuyor": { fiyat: "1.500 – 4.000 TL", oncelik: "Düşük" },
    "Klima kötü koku yapıyor": { fiyat: "750 – 1.500 TL", oncelik: "Düşük" },
    "Gösterge ışıkları yanıyor": { fiyat: "1.000 – 4.000 TL", oncelik: "Yüksek" },
    "Farlar zayıf yanıyor": { fiyat: "500 – 1.200 TL", oncelik: "Düşük" },
    "Silecekler çalışmıyor": { fiyat: "500 – 1.500 TL", oncelik: "Düşük" },
    "Araba stop ediyor": { fiyat: "3.000 – 7.000 TL", oncelik: "Acil" },
    "Hiç çalışmıyor": { fiyat: "5.000 – 20.000 TL", oncelik: "Acil" }
  };
  
  let bilgi = bilgiler[secim];
  if (!bilgi) {
    sonucAlan.innerText = "Lütfen bir sorun seçiniz.";
    return;
  }
  
  // Önceliğe göre renk
  sonucAlan.className = "";
  if (bilgi.oncelik === "Acil") sonucAlan.classList.add("acil");
  else if (bilgi.oncelik === "Yüksek") sonucAlan.classList.add("yuksek");
  else if (bilgi.oncelik === "Orta") sonucAlan.classList.add("orta");
  else sonucAlan.classList.add("dusuk");
  
  sonucAlan.innerHTML = `
        🔧 <b>Sorun:</b> ${secim}<br>
        💰 <b>Ortalama Fiyat:</b> ${bilgi.fiyat}<br>
        🚨 <b>Öncelik:</b> ${bilgi.oncelik}
    `;
}

/* =====================
   RANDEVU
===================== */
function randevuAl() {
  let isim = document.getElementById("isim").value;
  let tarih = document.getElementById("tarih").value;
  let saat = document.getElementById("saat").value;
  
  if (isim && tarih && saat) {
    document.getElementById("randevuSonuc").innerText =
      `✅ ${isim} için ${tarih} ${saat} randevusu oluşturuldu.`;
  } else {
    alert("Lütfen tüm alanları doldurun");
  }
}

/* =====================
   YILDIZ PUANLAMA
===================== */
let secilenPuan = 0;
let toplamPuan = 0;
let yorumSayisi = 0;

function puanVer(puan) {
  secilenPuan = puan;
  let yildizlar = document.querySelectorAll("#yildizlar span");
  
  yildizlar.forEach((yildiz, index) => {
    yildiz.style.color = index < puan ? "gold" : "gray";
  });
}

/* =====================
   YORUM + ORTALAMA PUAN
===================== */
function yorumEkle() {
  let ad = document.getElementById("yorumcu").value;
  let yorum = document.getElementById("yorum").value;
  
  if (!ad || !yorum || secilenPuan === 0) {
    alert("Ad, yorum ve yıldız puanı giriniz");
    return;
  }
  
  let li = document.createElement("li");
  li.innerText = `${ad} (${secilenPuan} ⭐): ${yorum}`;
  document.getElementById("yorumlar").appendChild(li);
  
  toplamPuan += secilenPuan;
  yorumSayisi++;
  
  let ortalama = (toplamPuan / yorumSayisi).toFixed(1);
  document.getElementById("ortalamaPuan").innerText =
    `⭐ Ortalama Puan: ${ortalama} / 5 (${yorumSayisi} yorum)`;
  
  // Temizle
  document.getElementById("yorumcu").value = "";
  document.getElementById("yorum").value = "";
  secilenPuan = 0;
  puanVer(0);
}