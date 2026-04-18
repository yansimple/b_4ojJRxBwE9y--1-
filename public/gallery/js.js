(function() {
  'use strict';

  // Elements
  const preloader = document.getElementById('preloader');
  const progressBar = document.getElementById('progressBar');
  const percentText = document.getElementById('percent');
  const gallery = document.getElementById('gallery');
  const transition = document.getElementById('transition');
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const currentEl = document.getElementById('current');

  // State
  let current = 0;
  let isAnimating = false;
  const total = slides.length;

  // Image URLs
  const images = [
    'images/01.jpeg',
    'images/02.jpeg',
    'images/03.jpeg',
    'images/04.jpeg',
    'images/05.jpeg'
  ];

  // Preload images
  let loaded = 0;
  
  function updateProgress() {
    const percent = Math.round((loaded / images.length) * 100);
    progressBar.style.width = percent + '%';
    percentText.textContent = percent + '%';

    if (loaded === images.length) {
      setTimeout(hidePreloader, 500);
    }
  }

  function hidePreloader() {
    preloader.classList.add('hidden');
    gallery.classList.add('visible');
  }

  images.forEach(src => {
    const img = new Image();
    img.onload = img.onerror = () => {
      loaded++;
      updateProgress();
    };
    img.src = src;
  });

  // Fallback - hide preloader after 5 seconds
  setTimeout(() => {
    if (!preloader.classList.contains('hidden')) {
      hidePreloader();
    }
  }, 5000);

  // Go to slide
  function goTo(index, direction) {
    if (isAnimating || index === current) return;
    isAnimating = true;

    const dir = direction || (index > current ? 'down' : 'up');

    // Start transition
    transition.className = 'transition ' + dir;

    setTimeout(() => {
      // Switch slides
      slides[current].classList.remove('active');
      slides[index].classList.add('active');
      
      // Update dots
      dots[current].classList.remove('active');
      dots[index].classList.add('active');
      
      // Update counter
      currentEl.textContent = String(index + 1).padStart(2, '0');
      
      current = index;

      // Transition out
      transition.className = 'transition ' + dir + '-out';

      setTimeout(() => {
        transition.className = 'transition';
        isAnimating = false;
      }, 600);
    }, 500);
  }

  function next() {
    const nextIndex = (current + 1) % total;
    goTo(nextIndex, 'down');
  }

  function prev() {
    const prevIndex = (current - 1 + total) % total;
    goTo(prevIndex, 'up');
  }

  // Wheel navigation
  let wheelTimeout;
  document.addEventListener('wheel', e => {
    if (wheelTimeout) return;
    wheelTimeout = setTimeout(() => { wheelTimeout = null; }, 100);
    
    if (e.deltaY > 0) next();
    else prev();
  }, { passive: true });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next();
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') prev();
  });

  // Touch navigation
  let touchStartY = 0;
  let touchStartX = 0;

  document.addEventListener('touchstart', e => {
    touchStartY = e.touches[0].clientY;
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  document.addEventListener('touchend', e => {
    const deltaY = touchStartY - e.changedTouches[0].clientY;
    const deltaX = touchStartX - e.changedTouches[0].clientX;
    
    if (Math.abs(deltaY) > Math.abs(deltaX)) {
      if (deltaY > 50) next();
      else if (deltaY < -50) prev();
    } else {
      if (deltaX > 50) next();
      else if (deltaX < -50) prev();
    }
  }, { passive: true });

  // Dot navigation
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const index = parseInt(dot.dataset.index);
      goTo(index);
    });
  });

  // Parallax effect
  document.addEventListener('mousemove', e => {
    const activeSlide = document.querySelector('.slide.active');
    if (!activeSlide) return;

    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    const bg = activeSlide.querySelector('.slide-bg');
    const content = activeSlide.querySelector('.slide-content');

    if (bg) {
      bg.style.transform = `translate(${x * 20}px, ${y * 20}px) scale(1.1)`;
    }
    if (content) {
      content.style.transform = `translate(${x * -10}px, ${y * -10}px)`;
    }
  });

})();
