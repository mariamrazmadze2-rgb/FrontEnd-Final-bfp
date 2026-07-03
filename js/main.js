document.addEventListener('DOMContentLoaded', function () {

  // ტელე მენიუ
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function () {
      mainNav.classList.toggle('open');
    });
  }

  // კალათა
  const wishlistBtns = document.querySelectorAll('.wishlist-btn');
  let wishlist = JSON.parse(localStorage.getItem('wishlist'));
  if (!wishlist) {
    wishlist = [];
  }

  for (let i = 0; i < wishlistBtns.length; i++) {
    const btn = wishlistBtns[i];
    const id = btn.getAttribute('data-id');
    const icon = btn.querySelector('img');

    if (wishlist.indexOf(id) !== -1) {
      btn.classList.add('active');
      icon.src = 'images/icons/heart-filled.svg';
    }

    btn.onclick = function () {
      if (wishlist.indexOf(id) !== -1) {
        wishlist = wishlist.filter(function (item) {
          return item !== id;
        });

        btn.classList.remove('active');
        icon.src = 'images/icons/heart-outline.svg';
      } else {
        wishlist.push(id);
        btn.classList.add('active');
        icon.src = 'images/icons/heart-filled.svg';
      }

      localStorage.setItem('wishlist', JSON.stringify(wishlist));
    };
  }

  // ძებან
  const searchForm = document.getElementById('search-form');

  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const input = document.getElementById('search-input');
      const query = input.value.toLowerCase();

      const cards = document.querySelectorAll('.product-card');

      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const title = card.querySelector('.product-title').textContent.toLowerCase();

        if (title.indexOf(query) > -1) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      }
    });
  }

});