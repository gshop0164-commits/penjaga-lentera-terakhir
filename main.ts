// Penjaga Lentera Terakhir — cerita pendek untuk animasi AI.
// Program/v1 entry: writes the story to /output/entry.txt (1-1000 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY = `Di kota yang mataharinya padam, Nara—gadis dua belas tahun—menjaga lentera terakhir. Tiap senja ia memanjat menara retak dengan korek kayu terakhir di sakunya, menyalakan sumbu, dan cahaya kuning itu menahan gelap yang merayap dari laut.

Suatu malam angin memadamkan api. Gelap menelan jalan, jendela, dan suara. Nara tidak berlari. Ia memanjat menara dalam gelap, meraba anak tangga yang dingin, lalu membuka kancing bajunya: di bawah tulang rusuknya berdenyut cahaya kecil warisan ibunya—nyala yang hanya menyala bila dibagikan.

Ia meniup cahaya itu ke sumbu. Lentera menyala lagi, lebih terang dari sebelumnya, dan satu demi satu, di tiap jendela kota, lampu-lampu kecil ikut menyala. Ternyata cahaya itu selama ini tersimpan di dada setiap orang, menunggu seseorang berani menyala lebih dulu.

Pagi harinya matahari tetap tak terbit. Tapi kota itu tak lagi gelap.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
console.log(`wrote entry.txt (${[...STORY].length} characters)`);
