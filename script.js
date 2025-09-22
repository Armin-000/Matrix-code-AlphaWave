const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

let columns;
let drops;

function resizeCanvas() {
    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;
    columns = Math.floor(canvas.width / 16);
    drops = Array(columns).fill(1);
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

const chars = "アカサタナハマヤラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const fontSize = 16;

function drawMatrix() {
    ctx.fillStyle = "rgba(0,0,0,0.1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(0, 146, 199, 1)";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}
setInterval(drawMatrix, 40);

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