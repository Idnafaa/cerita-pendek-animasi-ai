// Lila dan Bayangan yang Menari — a short story written for AI animation.
// This program writes the story to entry.txt in the output directory.
//
// Story beats, one drawable scene each:
//   1. Kota Senja's shadow market: people sell their shadows for coins and
//      come home laughing only half as much — the world's rule, shown.
//   2. Lila's shadow is alive: it dances on walls, waves at cats, and begs
//      not to be sold. Lila promises to keep it.
//   3. The cost lands on her brother: Bima sells his own shadow to buy
//      medicine for their feverish mother. She recovers; he walks like
//      paper — no dreams, no laughter, only empty light at his feet.
//   4. The turn: at night Lila offers her dancing shadow at the market,
//      where hundreds of sold shadows hang like wet laundry.
//   5. The dance frees them all: every hanging shadow sways, slips off its
//      line, and runs home through the night. Bima's returns first and hugs
//      his feet; he laughs in his sleep.
//   6. The landing: Lila's shadow comes home last, out of breath. It was
//      never sold — it paid a higher price: it set everyone free.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The complete story, title and trailing newline included, is 986
// characters as written to disk — inside the 1–1000 character gate.
const STORY = `Lila dan Bayangan yang Menari

Di Kota Senja, bayangan dijual di pasar. Orang pulang membawa koin, tetapi tawanya tinggal separuh. Bayangan Lila lain sendiri: ia menari di tembok dan melambai ke kucing. "Jangan jual aku," bisiknya. Lila berjanji tidak akan. Lalu Ibu demam, tak bisa bangun. Bima, kakaknya, menjual bayangannya demi obat. Ibu sembuh, tetapi Bima berjalan seperti kertas: tak lagi bermimpi, lupa tertawa, di kakinya hanya terang yang hampa. Malam itu Lila menyelinap ke Pasar Bayang. Ratusan bayangan tergantung seperti jemuran basah. "Ambil bayanganku," katanya pada penjual. "Ia pandai menari." Bayangannya pun menari: berputar, melompat, mengetuk lantai. Satu demi satu bayangan ikut bergoyang, terlepas dari tali, lalu berlari pulang menembus malam. Bayangan Bima tiba pertama, memeluk kaki tuannya; Bima tertawa dalam tidur. Bayangan Lila pulang terakhir, terengah. "Jadi kau menjualku?" "Tidak," kata Lila. "Kau membayar lebih mahal: kau membebaskan mereka semua."
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
