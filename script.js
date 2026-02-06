document.addEventListener("DOMContentLoaded", () => {

  /* =====================
     TOMBOL DOWNLOAD
  ===================== */
  let clickCount = 0;
  const btn = document.getElementById("ctaBtn");
  const modal = document.getElementById("rewardModal");

  if (btn) {
    btn.addEventListener("click", () => {
      clickCount++;

      if (clickCount === 1) {
        window.open("https://shopee.co.id/AI-SKILL-MASTERY-2025-Kuasai-Artificial-Intelligence-dan-Cuan-Maksimal-dengan-Optimasi-Kerja-AI-i.1294586462.28020316849?extraParams=%7B%22display_model_id%22%3A242226663400%2C%22model_selection_logic%22%3A2%7D&sp_atk=bc3db998-5850-4ca6-87be-1f18acf1d965&xptdk=bc3db998-5850-4ca6-87be-1f18acf1d965", "_blank");  /* ===GANTI # DENGAN LINK DI ANTARA "dan"==== */
      } else {
        modal.classList.add("active");
        playSuccessCheck();
      }
    });
  }

  /* =====================
     LIVE PEMBAYARAN
  ===================== */
  const track = document.getElementById("liveTrack");
  if (!track) return;

  /* VARIASI NAMA SUPER BANYAK */
  const baseNames = [
    "Andi","Budi","Rina","Siti","Dewi","Ayu","Putri","Rizki","Fajar",
    "Agus","Yudi","Bayu","Dimas","Arif","Doni","Rio","Kevin","Alif",
    "Nanda","Indra","Ilham","Farhan","Hendra","Wahyu","Eko","Rendi",
    "Bagas","Iqbal","Akbar","Reza","Yoga","Surya","Bima","Rafi",
    "Hafiz","Fikri","Ridho","Faiz","Zaki","Salman","Aziz",
    "Maya","Intan","Nabila","Aulia","Nisa","Amelia","Citra",
    "Lestari","Anisa","Rahma","Safira","Zahra","Nadya",
    "Aisyah","Fatin","Sheila","Aurel","Keisha","Kayla",
    "Wulan","Ratna","Melati","Novi"
  ];

  function randomName() {
    const name = baseNames[Math.floor(Math.random() * baseNames.length)];
    const initial = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    return `${name} ${initial}***`;
  }

  function randomAmount() {
    return "Rp" + (Math.floor(Math.random() * 600000) + 50000)
      .toLocaleString("id-ID");
  }

  function randomTime() {
    const times = [
      "Baru saja","10 Detik lalu","30 Detik lalu",
      "1 Menit lalu","2 Menit lalu","3 Menit lalu"
    ];
    return times[Math.floor(Math.random() * times.length)];
  }

  function createLiveItem() {
    const item = document.createElement("div");
    item.className = "live-item";
    item.innerHTML = `
      <div class="live-info">
        <strong>${randomName()}</strong>
        <small>Telah ditarik ke DANA</small>
      </div>
      <div class="live-amount">
        <span class="amount">${randomAmount()}</span>
        <small>${randomTime()}</small>
      </div>
    `;
    track.prepend(item);
    if (track.children.length > 6) {
      track.lastElementChild.remove();
    }
  }

  for (let i = 0; i < 4; i++) createLiveItem();
  setInterval(createLiveItem, 3000);
});

/* =====================
   CEK SALDO
===================== */
function goCek() {
  window.open("https://shopee.co.id/HERBAL-OBAT-KUAT-PRIA-TAHAN-LAMA-STAMINA-PRIA-TERBAIK-TAHAN-LAMA-ISI-24-KAPSUL-MERAH--i.1341737822.26916973592?extraParams=%7B%22display_model_id%22%3A207957935665%2C%22model_selection_logic%22%3A2%7D&sp_atk=e17b52d8-1b41-41c7-a353-103fc0a77b57&xptdk=e17b52d8-1b41-41c7-a353-103fc0a77b57", "_blank");   /* ===GANTI # DENGAN LINK DI ANTARA "dan"==== */
}

/* =====================
   LOTTIE SUCCESS
===================== */
function playSuccessCheck() {
  const el = document.getElementById("successLottie");
  if (!el) return;

  el.innerHTML = "";
  lottie.loadAnimation({
    container: el,
    renderer: "svg",
    loop: false,
    autoplay: true,
    path: "https://assets5.lottiefiles.com/packages/lf20_xlkxtmul.json"
  });
}

