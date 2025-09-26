const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

let dynamicFontSize = 16; 
let rows;    
let h_drops; 
let xStartOffset = 0; 
let yStartOffset = 0; 
// KLJUČNA IZMJENA: Matrix sada zauzima samo 35% visine ekrana
const MATRIX_HEIGHT_RATIO = 0.35; 

/**
 * Prilagođava dimenzije canvasa i inicijalizira varijable s vertikalnim centriranjem
 */
function resizeCanvas() {
    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;
    
    // Dinamičko određivanje veličine fonta
    dynamicFontSize = (canvas.width < 768) ? 12 : 16; 

    // IZRAČUN BROJA REDAKA KOJI ĆE STATI U SREDIŠNJU ZONU
    const matrixVisibleHeight = canvas.height * MATRIX_HEIGHT_RATIO;
    
    rows = Math.floor(matrixVisibleHeight / dynamicFontSize); 
    const fullCols = Math.floor(canvas.width / dynamicFontSize); 

    // IZRAČUN OFFSET-a (POMAKA) ZA CENTRIRANJE
    const actualMatrixHeight = rows * dynamicFontSize;
    
    xStartOffset = 0; // PUNA ŠIRINA
    // Vertikalni offset postavlja Matrix u centar preostalog prostora
    yStartOffset = (canvas.height - actualMatrixHeight) / 2; 
    
    h_drops = [];
    for (let i = 0; i < rows; i++) {
        // Brzina kretanja prilagođena manjem fontu
        const speed = Math.random() * 0.7 + 0.3; 
        
        const initialX = Math.floor(Math.random() * fullCols);
        const initialT = Math.random() * 2 * Math.PI; 
        
        h_drops.push({
            x: initialX, 
            speed: speed, 
            resetPoint: fullCols + Math.floor(Math.random() * 5),
            t: initialT // Faza (tajmer)
        });
    }
}

// Inicijalno postavljanje i praćenje promjene veličine prozora
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const chars = "アカサタナハマヤラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * Funkcija za crtanje Matrix efekta - PUNA ŠIRINA, JAKO CENTRIRANA VISINA
 */
function drawMatrix() {
    // Smanjena transparentnost (0.05) za glatki trag (ispunjavamo cijeli canvas)
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // EFEKT SJAJA (GLOW)
    ctx.shadowColor = "rgba(0, 146, 199, 0.8)"; 
    ctx.shadowBlur = 10; 

    // Korištenje dinamičke veličine fonta
    ctx.font = dynamicFontSize + "px monospace";

    // **Konstante za kontrolu valova**
    const waveAmplitude = 30;       // Dominantan GORE-DOLJE pokret
    const waveTimeSpeed = 0.02;     // Sporija valna animacija
    const waveLengthFactor = 0.15;  // Gustoća vala po X-osi
    
    // **Konstante za FADE-OUT Rep**
    const fullCols = Math.floor(canvas.width / dynamicFontSize); 
    const trailStartCol = fullCols * 0.7; // Trag počinje na 70% širine

    for (let i = 0; i < h_drops.length; i++) {
        const drop = h_drops[i]; 
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        
        // 1. IZRAČUN VALOVITOG Y-POMAKA
        const yOffset = Math.sin(drop.t + drop.x * waveLengthFactor) * waveAmplitude;
        
        // VALOVITI Y-položaj: Vertikalni offset + (Redak * Veličina fonta) + Y-val
        const wavyY = yStartOffset + (i * dynamicFontSize) + yOffset; 
        
        // HORIZONTALNI X-položaj: Puna širina
        const wavyX = drop.x * dynamicFontSize;
        
        // 2. IZRAČUN TRANSPARENTNOSTI/SVJETLINE ZA FADE-OUT
        let opacity = 1.0;
        // Znak je u zoni traga (posljednjih 30% širine)
        if (drop.x > trailStartCol) {
            opacity = 1.0 - (drop.x - trailStartCol) / (fullCols - trailStartCol);
            opacity = Math.max(0.1, opacity);
        }

        // Postavljamo dinamičku boju za Fade-out/Sjaj
        ctx.fillStyle = `rgba(0, 146, 199, ${opacity})`;
        
        // Crtanje znaka
        ctx.fillText(text, wavyX, wavyY); 

        // 3. AŽURIRANJE POMAKA
        drop.x += drop.speed;        
        drop.t += waveTimeSpeed;     

        // 4. Provjera resetiranja
        if (drop.x > drop.resetPoint && Math.random() > 0.95) {
            drop.x = 0; // Reset na početak ekrana (0)
            drop.t = Math.random() * 2 * Math.PI;
        }
    }
    
    // Isključujemo sjenu nakon crtanja Matrixa
    ctx.shadowBlur = 0; 
}

// Postavljanje intervala za crtanje Matrix efekta
setInterval(drawMatrix, 40);


// Ostatak koda (Typing Loop) ostaje nepromijenjen:

function startTypingLoop() {
    const subtitles = [
        "where intelligence meets innovation",
        "changing the way you interact with technology",
        "precision, performance, and AI without limits"
    ];
    let currentTextIndex = 0;
    const textSlider = document.getElementById('text-slider');
    if (!textSlider) return;
    const el = textSlider.querySelector('.subtitle');
    const cursor = textSlider.querySelector('.cursor');
    if (!el || !cursor) return;

    function type(text, callback) {
        let i = 0;
        el.textContent = '';
        cursor.style.opacity = '1';
        cursor.classList.remove('cursor-blink');
        function typeChar() {
            if (i < text.length) {
                el.textContent += text.charAt(i);

                const baseDelay = Math.random() * 70 + 50;
                
                const char = text.charAt(i);
                const isPunctuation = char === ',' || char === '.';
                const delay = isPunctuation ? baseDelay + 250 : baseDelay;

                i++;
                setTimeout(typeChar, delay);
            } else {
                cursor.classList.add('cursor-blink');
                setTimeout(callback, 2000);
            }
        }
        typeChar();
    }

    function erase(callback) {
        let i = el.textContent.length - 1;
        cursor.classList.remove('cursor-blink');
        function eraseChar() {
            if (i >= 0) {
                el.textContent = el.textContent.slice(0, i);
                i--;
                setTimeout(eraseChar, 70);
            } else {
                cursor.classList.add('cursor-blink');
                callback();
            }
        }
        eraseChar();
    }

    function cycleText() {
        const textToDisplay = subtitles[currentTextIndex];
        type(textToDisplay, () => {
            erase(() => {
                currentTextIndex = (currentTextIndex + 1) % subtitles.length;
                cycleText();
            });
        });
    }

    cycleText();
}

startTypingLoop();