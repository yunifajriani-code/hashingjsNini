// ================================
// 🔐 Hashing Password + Verifikasi
// ================================

const bcrypt = require("bcrypt");

// Fungsi membuat hash dengan salt
async function buatHash(password) {
  try {
    const saltRounds = 10; // jumlah putaran salt
    const salt = await bcrypt.genSalt(saltRounds);
    const hashedPassword = await bcrypt.hash(password, salt);

    console.log("Password asli :", password);
    console.log("Salt unik      :", salt);
    console.log("Password hash  :", hashedPassword);

    return hashedPassword;
  } catch (err) {
    console.error("Terjadi kesalahan saat hashing:", err);
  }
}

// Fungsi verifikasi password
async function verifikasi(password, hashed) {
  try {
    const cocok = await bcrypt.compare(password, hashed);
    if (cocok) {
      console.log("✅ Password cocok! Akses diizinkan.");
    } else {
      console.log("❌ Password salah! Akses ditolak.");
    }
  } catch (err) {
    console.error("Kesalahan saat verifikasi:", err);
  }
}

// Jalankan contoh (fungsi async langsung dieksekusi)
(async () => {
  const passwordUser = "Ninidarkmode!";
  const hash = await buatHash(passwordUser);

  console.log("\n=== Proses Verifikasi ===");
  await verifikasi("Ninidarkmode!", hash); // benar
  await verifikasi("SalahBanget", hash);   // salah
})();