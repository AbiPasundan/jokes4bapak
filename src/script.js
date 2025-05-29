const jokes = [
    { id: 1, start: "Kenapa ayam nyebrang jalan?", end: "Karena dia mau ke seberang, lah!" },
    { id: 2, start: "Kenapa motor nggak bisa berdiri sendiri?", end: "Karena dia dua roda!" },
    { id: 3, start: "Kenapa laptop suka lembur?", end: "Karena dia kerja di keyboard!" },
    { id: 4, start: "Kenapa matahari tenggelam?", end: "Karena nggak bisa berenang" },
    { id: 5, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 6, start: "Burung, burung apa yang suka nolak?", end: "Burung gakgak" },
    { id: 7, start: "Sayuran apa yang dingin?", end: "Kembang cold" },
    { id: 8, start: "Nun mati bertemu ain?", end: "Ain nya terkejut" },
    { id: 9, start: "Gula, gula apa yang bukan gula?", end: "Gula aren’t" },
    { id: 10, start: "Nama kota apa yang banyak bapak-bapaknya?", end: "Purwodaddy" },
    { id: 11, start: "Bakso apa yang nggak boleh dilihat tapi enak dimakan?", end: "Bakso aurat" },
    { id: 12, start: "Hewan apa yang taat lalu lintas?", end: "Unta-makan keselamatan" },
    { id: 13, start: "Ikan, ikan apa yang bisa terbang?", end: "Lelelawar" },
    { id: 14, start: "Kenapa air mata warnanya bening?", end: "Kalau warna ijo namanya air matcha" },
    { id: 15, start: "Susu, susu apa yang selalu telat?", end: "Susu kedelay" },
    { id: 15, start: "Superhero yang selalu selamat di setiap keadaan?", end: "AkuAman" },
    { id: 16, start: "Roti, roti apa yang suka nyuri?", end: "Jambread" },
    { id: 17, start: "Kumis, kumis apa yang bikin salting?", end: "Kumiss you" },
    { id: 18, start: "Kenapa ginjal ada dua?", end: "Karena kalau satu ganjil" },
    { id: 19, start: "Gunung Sumbing kalau meletus bunyinya?", end: "Nuaaall" },
    { id: 20, start: "Huruf apa yang paling kedinginan?", end: "B, karena berada di tengah-tengah AC" },
    { id: 21, start: "Kera, kera apa yang diinjak nggak marah?", end: "Keramik" },
    { id: 22, start: "Gajah, gajah apa yang baik?", end: "Gajahat" },
    { id: 23, start: "Kue, kue apa yang nggak pernah bohong?", end: "Kue cucur" },
    { id: 24, start: "Hewan apa yang deket banget sama temen? ", end: "A Crab" },
    { id: 25, start: "Siapa pemain bola yang punya usaha pengobatan?", end: "David Bekam" },
    { id: 26, start: "Bubur apa yang kecil tapi bisa digedein?", end: "Bubur zoom-zoom" },
    { id: 27, start: "Telor asin takut ama siapa?", end: "Telur puyuh, karena tatonya lebih banyak" },
    { id: 28, start: "Apa persamaan antara uang dan rahasia?", end: "Sama-sama susah dipegang." },
    { id: 29, start: "Sabun apa yang paling genit?", end: "Sabun colek." },
    { id: 30, start: "Selalu diam di pojok tapi bisa keliling dunia?", end: "Perangko" },
    { id: 31, start: "Hewan apa yang bersaudara? ", end: "Katak Beradik." },
    { id: 32, start: "Pintu apa yang walaupun didorong sepuluh orang pun tidak terbuka? ", end: "Pintu yang ada tulisan ‘TARIK.’" },
    { id: 33, start: "Apa yang badannya hijau, kepalanya merah, jalannya mundur?", end: "Obat nyamuk bakar." },
    { id: 34, start: "Siapa yang potong rambut tiap hari tetapi tidak botak? ", end: "Tukang pangkas!" },
    { id: 35, start: "Kenapa air laut asin? ", end: "Karena ikannya pada berkeringat." },
    { id: 36, start: "Kenapa kambing berjenggot?", end: "Karena jika berkumis nanti dikira Pak Raden." },
    { id: 37, start: "Suku apa yang banyak berkeliaran di mal? ", end: "Suku-riti." },
    { id: 38, start: "Kuda apa yg paling capek? ", end: "Kuda-ki gunung sambil jongkok." },
    { id: 39, start: "Rambut putih namanya uban, rambut merah namanya pirang, kalau rambut hijau namanya apa? ", end: "Rambutan belum mateng." },
    { id: 40, start: "Kenapa di keyboard komputer ada tulisan ‘ENTER’?", end: " Karena kalau tulisannya ‘ENTAR’, programnya nggak jalan-jalan." },
    { id: 41, start: "Kenapa dokter jika akan mengoperasi mulutnya ditutup? ", end: "Karena jika matanya yang ditutup nggak bisa melihat dong." },
    { id: 42, start: "Sapi apa yang larinya cepat? ", end: "Sapi-da motor." },
    { id: 43, start: "Kentang apa yang bisa bikin bayi ketawa? ", end: "Kentang-tingtung-tingtang-tingtung." },
    { id: 44, start: "Binatang apa yang seluruh anggota tubuhnya ada di kepala? ", end: "Kutu rambut." },
    { id: 45, start: "Monyet apa yang menyebalkan? ", end: "Monyet-tel tv tidak bisa, monyetel radio tidak bisa juga." },
    { id: 46, start: "Apa persamaan kain jemuran dan telepon? ", end: "Keduanya jika sudah ‘kringgg’ boleh diangkat." },
    { id: 47, start: "Ikan apa yang matanya sangat banyak? ", end: "Ikan teri satu kilo." },
    { id: 48, start: "Kutu, kutu apa yang menakutkan? ", end: "Kutukan." },
    { id: 49, start: "Hewan apa yang hanya terdiri dari satu huruf?", end: "I’kan?" },
    { id: 50, start: "Hewan apa yang selalu sehat?", end: "Ularaga." },
    { id: 51, start: "Binatang apa yang tidak sampai-sampai? ", end: "Lama." },
    { id: 52, start: "Monyet apa yang senang maju mundur? ", end: "Monyet-trika baju." },
    { id: 53, start: "Hewan apa yang paling hening? ", end: "Semute." },
    { id: 54, start: "Ikan apa yang suka berhenti?", end: "Ikan pause." },
    { id: 55, start: "Kenapa ayam kalau berkokok, matanya merem? ", end: "Karena sudah hafal teksnya." },
    { id: 56, start: "Ayam apa yang nyebelin? ", end: "Ayamnya sudah habis, nasinya masih banyak." },
    { id: 57, start: "Uang 100 ribu kalau dilempar jadi apa?", end: " Jadi rebutan!" },
    { id: 58, start: "Gajah terbang dengan apa?", end: "Dengan susah payah." },
    { id: 59, start: "Hewan apa yang namanya dua huruf?", end: "U dan g." },
    { id: 60, start: "Gajah naik becak kelihatan apanya?", end: "Kelihatan bohongnya." },
    { id: 61, start: "Hewan apa yang namanya satu huruf?", end: "G ajah." },
    { id: 65, start: "", end: "" },
];

const btn = document.getElementById("btn");
const start = document.getElementById("start");
const end = document.getElementById("end");

let step = 0; // 0: generate, 1: lanjut, 2: ulang
let currentJoke = null;

btn.addEventListener('click', () => {
    if (step === 0) {
        // Ambil joke acak
        currentJoke = jokes[Math.floor(Math.random() * jokes.length)];
        start.textContent = currentJoke.start;
        end.textContent = ''; // Kosongkan bagian end
        btn.textContent = 'lanjut';
        step = 1;
    } else if (step === 1) {
        end.textContent = currentJoke.end;
        btn.textContent = 'generate again';
        step = 2;
    } else if (step === 2) {
        start.textContent = '';
        end.textContent = '';
        btn.textContent = 'Generate';
        step = 0;
    }
});
