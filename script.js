/* =====================================================
   NAULA RAORR — SCRAPBOOK SCRIPT
   ===================================================== */


/* =====================================================
   ELEMENTS
   ===================================================== */

   const startBtn = document.getElementById("startBtn");
   const nextBtn = document.getElementById("nextBtn");
   
   const cover = document.getElementById("cover");
   const scrapbook = document.getElementById("scrapbook");
   
   const music = document.getElementById("music");
   
   const pageTitle = document.getElementById("pageTitle");
   const pageNumber = document.getElementById("pageNumber");
   const typing = document.getElementById("typing");
   
   const birthdayEnd = document.getElementById("birthdayEnd");
   
   const candle = document.getElementById("candle");
   const flame = document.getElementById("flame");
   
   const blowText = document.getElementById("blowText");
   const wishContent = document.getElementById("wishContent");
   
   
   /* =====================================================
      LETTER PAGES
      ===================================================== */
   
   const pages = [
   
       {
           title: "To My Other Half",
   
           text: `happy birthday to one of those rare people who somehow bisa bikin ordinary days jadi memories worth keeping.
   
   I honestly don’t know how we ended up this far, tapi somehow, punya kamu di hidup aku tuh jadi salah satu hal yang dulu nggak pernah aku plan, tapi sekarang malah jadi salah satu hal yang paling aku syukuri, nauu..
   
   karena yaa, friendship buat aku tuh bukan cuma soal having fun together, ketawa sampe perut sakit, atau random conversations yang kadang nggak jelas ujungnya. it’s also about having someone who stays. someone yang mau dengerin pas hidup lagi messy, yang bisa diajak ngobrol soal hal paling random sampe malem, dan yang bahkan bisa duduk diem bareng tanpa rasanya jadi awkward.
   
   and somehow, u became that person.`
       },
   
   
       {
           title: "Somehow, We Became Us",
   
           text: `kalau dipikir-pikir, semua memories kita tuh kayak chapters in a book. ada chaos nya, ada ketawanya, ada juga masa-masa di mana kita sama-sama nggak tahu hidup mau dibawa ke mana wkwk, tapi somehow we figured things out together.
   
   kamu udah ada di saat aku merasa bisa ngelakuin segalanya, dan tetap ada di saat aku gatau harus berbuat apa. dan mungkin kamu nggak selalu sadar, tapi having u around really does make things feel lighter.
   
   one thing I really appreciate about u is how real u are.
   
   kamu nggak pernah berusaha pretend to be perfect. kamu ya kamu aja, dengan segala random-nya, keras kepalanya, humornya, dan semua hal kecil yang bikin kamu jadi kamu. and somehow, that’s exactly what makes people feel comfortable around u.`
       },
   
   
       {
           title: "I Hope You Know",
   
           text: `aku genuinely hope u know kalau keberadaan kamu punya impact yang jauh lebih besar daripada yang mungkin kamu sadari.
   
   kamu udah ngajarin aku banyak hal tanpa harus benar-benar ngajarin. tentang patience, tentang gimana caranya masih bisa ketawa di tengah hari-hari yang stressful, dan tentang tetap jalan meskipun kadang kita sendiri nggak tahu next step nya apa.
   
   life doesn’t really come with instructions, nau.. kita semua basically cuma figuring things out as we go.
   
   tapi punya seseorang yang jalan bareng kita somehow bikin perjalanan ini terasa a little less heavy.`
       },
   
   
       {
           title: "Another Year of You",
   
           text: `so today isn’t just about celebrating another year of ur life. ini juga tentang celebrating the person u’ve become sampai sejauh ini.
   
   I hope this year brings u things u didn’t even know u needed. opportunities yang nggak pernah kamu sangka bakal datang, moments yang bikin u proud of yourself, dan pengalaman yang bikin kamu sadar kalau ternyata kamu jauh lebih capable and stronger than u think.
   
   I hope u keep growing into the person u dream of becoming, tanpa kehilangan bagian-bagian dari diri kamu yang bikin kamu jadi kamu.
   
   your humor.
   your kindness.
   the way u care about people.
   bahkan hal-hal kecil yang mungkin kamu sendiri nggak sadar kalau orang lain notice.`
       },
   
   
       {
           title: "One Day, You'll Look Back",
   
           text: `semoga hari-hari kamu ke depan dipenuhi genuine laughter, conversations yang ujung-ujungnya selalu jadi cerita, dan quiet moments di mana kamu bisa berhenti sebentar terus mikir,
   
   “oh, ternyata aku udah sejauh ini.”
   
   dan kalau suatu hari hidup lagi nggak baik-baik aja, I hope u remember that u don’t have to figure everything out alone.
   
   selalu ada orang-orang yang care about u, yang appreciate kamu, dan yang genuinely seneng karena kamu ada di dunia ini.`
       },
   
   
       {
           title: "The Story Isn't Over",
   
           text: `birthdays are funny like that.
   
   mereka bikin kita pause sebentar, terus look back at everything that’s happened. kesalahan, pelajaran, small wins, unexpected turns, dan semua hal yang akhirnya membawa kita sampai ke titik ini.
   
   but birthdays also remind us that the story isn’t over.
   
   there are still so many pages left to write.
   
   masih banyak tempat yang belum kita datangi, cerita yang belum kita punya, hal-hal random yang belum kita ketawain (walaupun semua sudut bumi ini kita ketawain), dan memories yang bahkan sekarang kita nggak tahu bakal jadi penting suatu hari nanti.`
       },
   
   
       {
           title: "Where Life Takes You",
   
           text: `and honestly, I’m really excited to see where life takes u next.
   
   apa yang bakal kamu kejar, dreams mana yang akhirnya jadi reality, dan cerita random apa lagi yang nanti bakal kita ketawain karena dulu kita bisa-bisanya se random itu wkwk
   
   no matter how much time passes, atau sesibuk apa pun hidup nanti, I hope we never lose the connection that started all these memories in the first place.
   
   because friendships like this aren’t something u just replace.
   
   they’re something u appreciate, protect, and carry with u.`
       },
   
   
       {
           title: "Thank You",
   
           text: `so today, I just wanna say thank you.
   
   thank you for being the kind of friend people are lucky to have.
   
   thank you for all the memories we’ve already made.
   
   and thank you, in advance, for all the ones we haven’t made yet.
   
   happy birthday, my dear naurah🖤
   
   may this new year of ur life bring growth, peace, unexpected happiness, dan lebih banyak alasan buat u berhenti sebentar lalu mikir,
   
   “ternyata hidup nggak seburuk itu ya, nau.”`
       },
   
   
       {
           title: "Thank You For Staying",
   
           text: `and before this letter ends, I just wanna say one more thing.
   
   thank you, nauu.
   
   thank you for staying. thank you for surviving all the days that felt too heavy, for getting through things u probably thought you couldn’t, and for choosing to keep going even when life didn’t always make it easy.
   
   mungkin aku nggak tahu semua hal yang pernah kamu lewatin, dan mungkin ada banyak hal yang nggak pernah kamu ceritain. tapi aku tahu satu hal, u made it this far. and I’m really, really proud of u for that.`
       },
   
   
       {
           title: "You Made It This Far",
   
           text: `jadi, makasih ya nauu. makasih udah bertahan sampai hari ini. makasih udah tetap jadi diri kamu, even on the days when being yourself probably felt like the hardest thing to do.
   
   and most importantly, I hope u never forget this:
   
   jangan pernah ngerasa kalau keberadaan kamu itu sia-sia ya nauu. mungkin kadang kamu ngerasa cuma jadi satu bintang kecil di langit yang luas banget, tapi percaya aku, bahkan bulan pun bakal merasa sepi kalau nggak ada bintang yang nemenin.`
       },
   
   
       {
           title: "For The Girl Who Keeps Going",
   
           text: `semoga langkah kamu selalu ditemani takdir yang bersahabat dan harapan yang nggak pernah lelah berjalan. semoga di usia kamu yang baru ini, kamu bisa belajar untuk memperlakukan diri kamu lebih baik dari sebelumnya, nauu.
   
   and if someday u forget how far you’ve come, I hope u look back and remember that there’s always been a version of u worth being proud of.`
       },
   
   
       {
           title: "One More Chapter",
   
           text: `so, here’s to another year of u, another chapter, another thousand stories we haven’t lived yet.
   
   stay weird, stay loud, stay exactly who u are.
   
   and please, jangan cepet-cepet dewasa. kita masih punya banyak hal random yang harus dilakuin dulu xixi.
   
   I love u, nauu. always. 🖤`
       }
   
   ];
   
   
   /* =====================================================
      VARIABLES
      ===================================================== */
   
   let currentPage = 0;
   
   let charIndex = 0;
   
   let typingTimer = null;
   
   let candleBlown = false;
   
   
   /* =====================================================
      START SCRAPBOOK
      ===================================================== */
   
   startBtn.addEventListener("click", () => {
   
       cover.style.display = "none";
   
       scrapbook.style.display = "flex";
   
       /*
          Browser biasanya hanya mengizinkan audio
          setelah user melakukan interaction.
          Karena tombol ini diklik user, musik boleh dimainkan.
       */
   
       music.play().catch(() => {
           console.log("Music playback was blocked by browser.");
       });
   
       currentPage = 0;
   
       showPage();
   
   });
   
   
   /* =====================================================
      SHOW PAGE
      ===================================================== */
   
   function showPage() {
   
       clearTimeout(typingTimer);
   
       charIndex = 0;
   
       typing.innerHTML = "";
   
       pageTitle.innerHTML = pages[currentPage].title;
   
       pageNumber.innerHTML =
           String(currentPage + 1).padStart(2, "0");
   
       typeWriter();
   
   }
   
   
   /* =====================================================
      TYPEWRITER
      ===================================================== */
   
   function typeWriter() {
   
       const text = pages[currentPage].text;
   
       if (charIndex < text.length) {
   
           typing.innerHTML += text.charAt(charIndex);
   
           charIndex++;
   
           typingTimer = setTimeout(typeWriter, 20);
   
       }
   
   }
   
   
   /* =====================================================
      NEXT BUTTON
      ===================================================== */
   
   nextBtn.addEventListener("click", () => {
   
       /*
          Kalau teks masih sedang mengetik,
          klik Next akan langsung menyelesaikan
          teks halaman tersebut dulu.
       */
   
       if (charIndex < pages[currentPage].text.length) {
   
           clearTimeout(typingTimer);
   
           typing.innerHTML = pages[currentPage].text;
   
           charIndex = pages[currentPage].text.length;
   
           return;
   
       }
   
   
       /*
          Kalau masih ada halaman berikutnya,
          lanjut ke halaman berikutnya.
       */
   
       if (currentPage < pages.length - 1) {
   
           currentPage++;
   
           showPage();
   
           return;
   
       }
   
   
       /*
          Kalau sudah halaman terakhir,
          tampilkan ending birthday.
       */
   
       scrapbook.style.display = "none";
   
       birthdayEnd.style.display = "flex";
   
   });
   
   
  // =====================================================
// CANDLE BLOW
// =====================================================



// Klik candle = langsung mati
candle.addEventListener("click", () => {

    blowOutCandle();

});


// =====================================================
// MICROPHONE BLOW DETECTION
// =====================================================

async function startBlowDetection() {

    try {

        const stream =
            await navigator.mediaDevices.getUserMedia({
                audio: true
            });

        const audioContext =
            new (window.AudioContext ||
                window.webkitAudioContext)();

        const analyser =
            audioContext.createAnalyser();

        analyser.fftSize = 512;

        const microphone =
            audioContext.createMediaStreamSource(stream);

        microphone.connect(analyser);

        const data =
            new Uint8Array(analyser.fftSize);


        function detectBlow() {

            if (candleBlown) {

                stream.getTracks().forEach(track => {
                    track.stop();
                });

                audioContext.close();

                return;
            }


            analyser.getByteTimeDomainData(data);


            let sum = 0;


            for (let i = 0; i < data.length; i++) {

                const value =
                    data[i] - 128;

                sum += value * value;

            }


            const volume =
                Math.sqrt(sum / data.length);


            // Sensitivity tiupan
            if (volume > 18) {

                blowOutCandle();

                stream.getTracks().forEach(track => {
                    track.stop();
                });

                audioContext.close();

                return;
            }


            requestAnimationFrame(detectBlow);

        }


        detectBlow();


    } catch (error) {

        console.log(
            "Microphone permission unavailable.",
            error
        );

        if (blowText) {

            blowText.innerHTML =
                "Allow microphone access to blow the candle ✨";

        }

    }

}


// =====================================================
// BLOW OUT CANDLE
// =====================================================

function blowOutCandle() {

    if (candleBlown) {
        return;
    }


    candleBlown = true;


    // Matikan api
    if (flame) {
        flame.style.display = "none";
    }


    // Ubah tulisan
    if (blowText) {

        blowText.innerHTML =
            "Make your wish... ✨";

    }


    // Tunggu sebentar lalu tampilkan pesan akhir
    setTimeout(() => {

        if (wishContent) {

            wishContent.style.display = "flex";

        }


        if (blowText) {

            blowText.style.display = "none";

        }


        createConfetti();

    }, 900);

}


// =====================================================
// CONFETTI
// =====================================================

function createConfetti() {

    const symbols = [
        "✦",
        "✧",
        "♥",
        "♡",
        "✷",
        "✺",
        "·"
    ];


    for (let i = 0; i < 55; i++) {

        const confetti =
            document.createElement("div");


        confetti.className =
            "confetti";


        confetti.innerHTML =
            symbols[
                Math.floor(
                    Math.random() * symbols.length
                )
            ];


        confetti.style.left =
            Math.random() * 100 + "vw";


        confetti.style.fontSize =
            (10 + Math.random() * 20) + "px";


        confetti.style.animationDuration =
            (3 + Math.random() * 4) + "s";


        confetti.style.animationDelay =
            Math.random() * 1.5 + "s";


        document.body.appendChild(confetti);


        setTimeout(() => {

            confetti.remove();

        }, 8000);

    }

}


// =====================================================
// START MICROPHONE WHEN ENDING APPEARS
// =====================================================

const birthdayObserver =
    new MutationObserver(() => {

        if (
            birthdayEnd.style.display === "flex" &&
            !candleBlown
        ) {

            startBlowDetection();

        }

    });


birthdayObserver.observe(
    birthdayEnd,
    {
        attributes: true,
        attributeFilter: ["style"]
    }
);


// =====================================================
// MOBILE TOUCH
// =====================================================

candle.addEventListener("touchstart", () => {

    blowOutCandle();

});