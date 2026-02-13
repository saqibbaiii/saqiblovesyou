// ===== PAGE NAVIGATION =====
const pages = document.querySelectorAll('.page');
let currentPage = 0;

// Function to go to next page
function nextPage(n) {
  if (n < 1 || n > pages.length) return;
  pages[currentPage].classList.remove('active');
  currentPage = n - 1;
  pages[currentPage].classList.add('active');
  document.getElementById('clickSound').play();
}

// ===== MUSIC CONTROL =====
const bgMusic = document.getElementById('bgMusic');
const playBtn = document.getElementById('playMusicBtn');

playBtn.addEventListener('click', () => {
  bgMusic.play();
  playBtn.style.display = 'none';
});

// ===== SOUND EFFECTS =====
function playClick() { document.getElementById('clickSound').play(); }
function playHeart() { document.getElementById('heartSound').play(); }
function playPop() { document.getElementById('popSound').play(); }

// ===== GUESS SONG FUNCTION =====
function checkGuess() {
  const val = document.getElementById('guessInput').value.toLowerCase().trim();
  if(val === 'our song'){
    alert('Correct! 💗 You know it well!');
    playHeart();
  } else {
    alert('Try Again 💗');
  }
}

// ===== FLOATING HEARTS ANIMATION =====
function createFloatingHeart() {
  const heart = document.createElement('div');
  heart.classList.add('floating');
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
  heart.innerText = '💗';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 10000);
}
setInterval(createFloatingHeart, 300);

// ===== HIDDEN ITEM CLICK =====
const hiddenItem = document.querySelector('.hidden-item');
if(hiddenItem){
  hiddenItem.addEventListener('click', () => {
    alert('You found it! 💗');
    playPop();
  });
}

// ===== GIF / GIFT / COUPON CLICK =====
const gifts = document.querySelectorAll('.gift');
gifts.forEach(gift => {
  gift.addEventListener('click', () => {
    const msg = gift.dataset.msg || 'Gift 💗';
    alert(msg);
    playPop();
  });
});

const coupons = document.querySelectorAll('.coupon');
coupons.forEach(coupon => {
  coupon.addEventListener('click', () => {
    alert('You claimed a special coupon! 💗');
    playPop();
  });
});

// ===== GSAP EXAMPLES =====
// Character float in Page 1
const character = document.querySelector('.character');
if(character){
  gsap.from(character, {y: -100, opacity: 0, duration: 1.5, ease: "bounce.out"});
}

// Page transitions (optional extra smooth)
function goToPage(n){
  if(n < 1 || n > pages.length) return;
  gsap.to(pages[currentPage], {opacity: 0, duration:0.8, onComplete: ()=>{
    pages[currentPage].classList.remove('active');
    currentPage = n-1;
    pages[currentPage].classList.add('active');
    gsap.fromTo(pages[currentPage], {opacity:0}, {opacity:1, duration:0.8});
  }});
}