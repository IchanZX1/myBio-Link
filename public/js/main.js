/* main.js — Nexa Info interactions */
(function () {
  'use strict';

  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  const canUseCustomCursor = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (cursorDot && cursorRing && canUseCustomCursor) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    const moveRing = () => {
      ringX += (mouseX - ringX) * .11;
      ringY += (mouseY - ringY) * .11;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(moveRing);
    };
    moveRing();

    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  } else {
    cursorDot?.remove();
    cursorRing?.remove();
  }

  // Ripple effect on link cards
  document.querySelectorAll('.link-card').forEach(card => {
    card.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = card.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position:absolute;
        width:${size}px;
        height:${size}px;
        left:${e.clientX - rect.left - size / 2}px;
        top:${e.clientY - rect.top - size / 2}px;
        background:rgba(0,212,232,.12);
        border-radius:50%;
        transform:scale(0);
        animation:rippleAnim .6s ease-out forwards;
        pointer-events:none;
        z-index:0;
      `;
      card.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  // Inject ripple keyframe
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleAnim {
      to { transform: scale(2.5); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  // Pagination dots cycle (demo)
  const dots = document.querySelectorAll('.pagination-dots .dot');
  if (dots.length) {
    let current = 0;
    setInterval(() => {
      dots[current].classList.remove('active');
      current = (current + 1) % dots.length;
      dots[current].classList.add('active');
    }, 3500);
  }

  // Hover tilt subtle effect on avatar
  const avatarCard = document.querySelector('.avatar-card');
  if (avatarCard) {
    avatarCard.addEventListener('mousemove', e => {
      const rect = avatarCard.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rx = ((e.clientY - cy) / rect.height) * 8;
      const ry = ((e.clientX - cx) / rect.width) * -8;
      avatarCard.style.transform = `perspective(400px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    avatarCard.addEventListener('mouseleave', () => {
      avatarCard.style.transform = '';
    });
  }
})();
