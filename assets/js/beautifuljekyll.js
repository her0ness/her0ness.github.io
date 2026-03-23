// Dean Attali / Beautiful Jekyll 2023 — Rewritten for Bootstrap 5 (no jQuery)

let BeautifulJekyllJS = {

  bigImgEl : null,
  numImgs : null,

  init : function() {
    setTimeout(BeautifulJekyllJS.initNavbar, 10);

    // Shorten the navbar after scrolling a little bit down
    window.addEventListener('scroll', function() {
      const navbar = document.querySelector('.navbar');
      if (navbar && navbar.getBoundingClientRect().top + window.scrollY > 50) {
        navbar.classList.add('top-nav-short');
      } else if (navbar) {
        navbar.classList.remove('top-nav-short');
      }
    });

    // On mobile, hide the avatar when expanding the navbar menu
    const mainNavbar = document.getElementById('main-navbar');
    if (mainNavbar) {
      mainNavbar.addEventListener('show.bs.collapse', function () {
        document.querySelector('.navbar').classList.add('top-nav-expanded');
      });
      mainNavbar.addEventListener('hidden.bs.collapse', function () {
        document.querySelector('.navbar').classList.remove('top-nav-expanded');
      });
    }

    // show the big header image
    BeautifulJekyllJS.initImgs();

    BeautifulJekyllJS.initSearch();

    // Staggered fade-in for post cards
    BeautifulJekyllJS.initPostAnimations();
  },

  initNavbar : function() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    const bg = getComputedStyle(navbar).backgroundColor;
    const rgb = bg.replace(/[^\d,]/g, '').split(',');
    const brightness = Math.round((
      parseInt(rgb[0]) * 299 +
      parseInt(rgb[1]) * 587 +
      parseInt(rgb[2]) * 114
    ) / 1000);
    if (brightness <= 125) {
      navbar.classList.remove('navbar-light');
      navbar.classList.add('navbar-dark');
    } else {
      navbar.classList.remove('navbar-dark');
      navbar.classList.add('navbar-light');
    }
  },

  initImgs : function() {
    const bigImgsEl = document.getElementById('header-big-imgs');
    if (!bigImgsEl) return;

    BeautifulJekyllJS.bigImgEl = bigImgsEl;
    BeautifulJekyllJS.numImgs = bigImgsEl.getAttribute('data-num-img');

    const imgInfo = BeautifulJekyllJS.getImgInfo();
    BeautifulJekyllJS.setImg(imgInfo.src, imgInfo.desc);

    const getNextImg = function() {
      const imgInfo = BeautifulJekyllJS.getImgInfo();
      const src = imgInfo.src;
      const desc = imgInfo.desc;

      const prefetchImg = new Image();
      prefetchImg.src = src;

      setTimeout(function(){
        const img = document.createElement('div');
        img.className = 'big-img-transition';
        img.style.backgroundImage = 'url(' + src + ')';
        const introHeader = document.querySelector('.intro-header.big-img');
        if (introHeader) {
          introHeader.insertBefore(img, introHeader.firstChild);
        }
        setTimeout(function(){ img.style.opacity = '1'; }, 50);

        setTimeout(function() {
          BeautifulJekyllJS.setImg(src, desc);
          if (img.parentNode) img.parentNode.removeChild(img);
          getNextImg();
        }, 1000);
      }, 6000);
    };

    if (BeautifulJekyllJS.numImgs > 1) {
      getNextImg();
    }
  },

  getImgInfo : function() {
    const randNum = Math.floor((Math.random() * BeautifulJekyllJS.numImgs) + 1);
    const src = BeautifulJekyllJS.bigImgEl.getAttribute('data-img-src-' + randNum);
    const desc = BeautifulJekyllJS.bigImgEl.getAttribute('data-img-desc-' + randNum);
    return { src : src, desc : desc };
  },

  setImg : function(src, desc) {
    const header = document.querySelector('.intro-header.big-img');
    if (header) {
      header.style.backgroundImage = 'url(' + src + ')';
    }
    const imgDesc = document.querySelector('.img-desc');
    if (imgDesc) {
      if (desc) {
        imgDesc.textContent = desc;
        imgDesc.style.display = '';
      } else {
        imgDesc.style.display = 'none';
      }
    }
  },

  initSearch : function() {
    if (!document.getElementById('beautifuljekyll-search-overlay')) return;

    const searchLink = document.getElementById('nav-search-link');
    const searchOverlay = document.getElementById('beautifuljekyll-search-overlay');
    const searchExit = document.getElementById('nav-search-exit');
    const searchInput = document.getElementById('nav-search-input');

    function openSearch() {
      searchOverlay.style.display = 'flex';
      searchInput.focus();
      searchInput.select();
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = window.innerWidth - document.documentElement.clientWidth + 'px';
    }

    function closeSearch() {
      searchOverlay.style.display = 'none';
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }

    if (searchLink) {
      searchLink.addEventListener('click', function(e) {
        e.preventDefault();
        openSearch();
      });
    }

    if (searchExit) {
      searchExit.addEventListener('click', function(e) {
        e.preventDefault();
        closeSearch();
      });
    }

    // Close on clicking the overlay background (not the input/results)
    searchOverlay.addEventListener('click', function(e) {
      if (e.target === searchOverlay) {
        closeSearch();
      }
    });

    document.addEventListener('keyup', function(e) {
      if (e.key === 'Escape') {
        closeSearch();
      }
    });
  },

  initPostAnimations : function() {
    const posts = document.querySelectorAll('.post-preview');
    posts.forEach(function(post, i) {
      post.style.opacity = '0';
      post.style.transform = 'translateY(20px)';
      post.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      setTimeout(function() {
        post.style.opacity = '1';
        post.style.transform = 'translateY(0)';
      }, 100 + i * 80);
    });
  }
};

document.addEventListener('DOMContentLoaded', BeautifulJekyllJS.init);
