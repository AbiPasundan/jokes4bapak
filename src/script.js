const jokes = [
    { start: "Kenapa ayam nyebrang jalan?", end: "Karena dia mau ke seberang, lah!" },
    { start: "Kenapa motor nggak bisa berdiri sendiri?", end: "Karena dia dua roda!" },
    { start: "Kenapa laptop suka lembur?", end: "Karena dia kerja di keyboard!" },
    { start: "Kenapa kucing suka tidur?", end: "Karena dia punya 9 nyawa, capek dong!" },
    { start: "Kenapa programmer suka ngopi?", end: "Karena tanpa kopi, hidupnya error!" },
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
