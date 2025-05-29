const jokes = [
    { id: 1, start: "Kenapa ayam nyebrang jalan?", end: "Karena dia mau ke seberang, lah!" },
    { id: 2, start: "Kenapa motor nggak bisa berdiri sendiri?", end: "Karena dia dua roda!" },
    { id: 3, start: "Kenapa laptop suka lembur?", end: "Karena dia kerja di keyboard!" },
    { id: 4, start: "Kenapa kucing suka tidur?", end: "Karena dia punya 9 nyawa, capek dong!" },
    { id: 5, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 6, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 7, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 8, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 9, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 10, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 11, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 12, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 13, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 14, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 15, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 15, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 16, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 17, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 18, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 19, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 20, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 21, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 22, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 23, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 24, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 25, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 26, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 27, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 28, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 29, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 30, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 31, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 32, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 33, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 34, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 35, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 36, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 37, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 38, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
    { id: 39, start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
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
