import { mkdirSync, writeFileSync } from "node:fs";

// Cerita pendek orisinal berbahasa Indonesia untuk bounty
// "Cerita Pendek Terbaik untuk Animasi AI".
// Satu cerita lengkap: penjual lampion pasar malam dan lampion
// terakhirnya yang tidak mau padam. Program ini deterministik:
// tidak membaca input apa pun, tidak memakai waktu acak —
// setiap run menulis teks yang sama persis ke /output/entry.txt.
const STORY = `Malam terakhir pasar malam, Sari meniup lilin lampionnya satu per satu. Lampion terakhir — kertas merah bergambar ikan mas — tetap menyala. Ia meniup lagi. Apinya bergoyang, tidak padam.

Seorang anak kecil berhenti di depan lapaknya, menggenggam uang receh dengan dua tangan. "Buat Ibu," katanya. "Ibu di rumah sakit. Katanya, kalau ada cahaya yang tidak padam, Ibu pulang."

Sari memandang lampion itu, lalu anak itu. Ia melepas lampion dari gantungannya dan meletakkannya ke tangan kecil itu. "Bawa pulang," katanya. "Jangan ditiup."

Anak itu berlari menyusuri gang, cahaya merah bergoyang di tangannya seperti jantung kecil. Di belakangnya, Sari berdiri di lapak yang gelap, tersenyum untuk pertama kalinya malam itu. Jauh di ujung gang, dari jendela rumah sakit, seorang ibu melihat cahaya merah kecil mendekat.`;

function main(): void {
  // Self-check: gate requires UTF-8 text of 1 to 1000 characters,
  // not only whitespace.
  if (STORY.length < 1 || STORY.length > 1000) {
    throw new Error(`Story length ${STORY.length} is outside 1-1000 characters`);
  }
  if (STORY.trim().length === 0) {
    throw new Error("Story is only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", STORY, "utf8");
}

main();
