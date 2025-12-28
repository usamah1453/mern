console.log("Hello JavaScript");

// import dengan named export
import { penjumlahan, PI } from "./kalkolator.js";

// import dengan default export (langsung jadi varialbe baru
import apaLah from "./kalkolator.js";

const hasilJumlah = penjumlahan(10, 20);
console.log(`Hasil Penjumlahan: ${hasilJumlah}`);

const LuasPermukaanBumi = 4 * PI * (6371 * 6371);
console.log(`Luas Permukaan Bumi adalah: ${LuasPermukaanBumi.toLocaleString()} km²`);
