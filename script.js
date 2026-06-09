(() => {
  const products = [
    {
      id: 'argan-oil',
      category: 'hair',
      title: 'Huile d´Argan',
      desc: 'Natural argan oil for deep hydration and skin comfort.',
      size: '50 ml',
      price: 120.0,
      tag: 'Soins naturels',
      scent: 'Argan',
      imageVariant: 1,
      imageSrc: 'ee.jpg',
    },
    {
      id: 'Sider',
      category: 'skincare',
      title: 'Poudre de Sidr',
      desc: 'plant powder that gently cleanses, purifies, and soothes the skin and scalp. 🌿',
      size: '250 g',
      price: 98.0,
      tag: 'Soins naturels',
      scent: 'Argan',
      imageVariant: 2,
      imageSrc: 'sider.jpg',
    },
    {
      id: 'beard-cedar',
      category: 'beard',
      title: 'Créme de rasage pour hommes',
      desc: 'An all-natural shaving cream crafted specifically for men to deliver a smooth, irritation-free shave. Formulated with soothing botanical ingredients, it creates a rich protective layer that allows the razor to glide effortlessly while deeply comforting the skin.🪒',
      size: '25 ml',
      price: 199.0,
      tag: 'Beard',
      scent: 'Cedarwood & Warm Spice',
      imageVariant: 2,
      imageSrc:  'xx.jpg',
    },
    {
      id: 'groomage-aker al fassi',
      category: 'groomage',
      title: 'Gommage Ã  l´Aker Fassi',
      desc: 'xfoliating scrub that removes dead skin, brightens the complexion, and gives a soft, radiant glow. 🌹',
      size: '200 g',
      price: 110.0,
      tag: 'Groomage',
      scent: 'Vanilla & Amber',
      imageVariant: 3,
      imageSrc: 'tt.jpg',
    },
    {
      id: 'hair-hydration-rose',
      category: 'hair',
      title: 'Huil Anti Chute 🏅',
      desc: ' MOST SELLER PRODUCT       Nourishes dry strands and adds a soft, healthy luster.',
      size: '50 ml',
      price: 349.0,
      tag: 'Hair',
      scent: 'Rose & Honey',
      imageVariant: 2,
      imageSrc: 'vv.jpg',
    },
    {
      id: 'huil apres rasage',
      category: 'beard',
      title: 'Huile Aprés-Rasage pour hommes',
      desc: 'A lightweight, all-natural after-shave oil that instantly calms razor burn, deeply hydrates, and repairs the skin barrier without feeling greasy.🧴',
      size: '25 ml',
      price: 150.0,
      tag: 'Beard',
      scent: 'Oak & Smoke',
      imageVariant: 1,
      imageSrc: 'jj.jpg',
    },
    {
      id: 'nila ',
      category: 'groomage',
      title: 'Gommage au Nila Bleue',
      desc: 'exfoliating scrub that purifies the skin, refines texture, and enhances a smooth, luminous complexion. 💙',
      size: '200 g',
      price: 120.0,
      tag: 'Groomage',
      scent: 'Sandalwood & Vanilla',
      imageVariant: 3,
      imageSrc: 'qq.jpg',
    },
    {
      id: 'grommage cafe',
      category: 'groomage',
      title: 'Gommage au Cafe',
      desc: 'An all-natural, energizing coffee scrub designed for both face and body. Packed with rich antioxidants, it gently buffs away dead skin cells, boosts circulation, and targets cellulite to leave your skin firm, smooth, and deeply revitalized.☕',
      size: '200 g',
      price: 95.0,
      tag: 'Groomage',
      scent: 'Sandalwood & Vanilla',
      imageVariant: 3,
      imageSrc: 'rr.jpg',
    },
  
    {
      id: 'TBRIMA',
      category: 'skincare',
      title: 'Tbrima naturel',
      desc: 'exfoliating herbal scrub that cleans, smooths, and brightens the skin. 🌿.',
      size: '100 g',
      price: 85.0,
      tag: 'Soins naturels',
      scent: 'Argan',
      imageVariant: 2,
      imageSrc: 'ww.jpg',
    },
    {
      id: 'cofferts',
      category: 'pack',
      title: 'Coffrets Morocco Nature 🎁✨',
      desc: 'Expertly curated gift sets combining our finest 100% natural Moroccan skincare essentials 🌿. Designed to offer a complete, luxurious self-care ritual 🧖‍♂️🧖‍♀️ or the perfect thoughtful gift for someone special 💖..',
      size: '',
      price: 799.0,
      tag: 'Soins naturels',
      scent: 'Argan',
      imageVariant: 2,
      imageSrc: 'aa.jpg',
    },
    {
      id: 'cofferts',
      category: 'pack',
      title: 'Coffrets pour les hommes 🪒🦁',
      desc: 'The ultimate 100% natural grooming ritual for men 🌿. This premium set combines our essential post-shave and skincare heroes to keep his skin smooth, hydrated, and completely irritation-free 🛡️✨.',
      size: '',
      price: 799.0,
      tag: 'Soins naturels',
      scent: 'Argan',
      imageVariant: 2,
      imageSrc: 'oo.jpg',
    },
    {
      id: 'hair-oil-nigelle',
      category: 'hair',
      title: 'Huile de Nigelle🌱🖤',
      desc: 'A 100% pure Black Seed Oil that clears acne-prone skin, calms inflammation, and strengthens hair from root to tip.',
      size: '50 ml',
      price: 90.0,
      tag: 'Soins naturels',
      scent: 'Argan',
      imageVariant: 2,
      imageSrc: 'cc.jpg',
    },
    {
      id: 'hair-oil-nigelle',
      category: 'pack',
      title: 'Coffret Rituel Naturel (6 Pcs) 📦🌿',
      desc: 'The ultimate 6-piece Moroccan beauty ritual for head-to-toe care. It purifies, exfoliates, and deeply nourishes your skin and hair using 100% natural essentials.',
      size: '',
      price: 499.0,
      tag: 'Soins naturels',
      scent: 'Argan',
      imageVariant: 2,
      imageSrc: 'zz.jpg',
    },
    {
      id: 'hair-oil-nigelle',
      category: 'hair',
      title: 'Huile de Ricin🌱✨',
      desc: 'A 100% pure, thick Castor Oil dedicated to deeply nourishing follicles, boosting rapid hair growth, and strengthening weak nails💇‍♀️.',
      size: '50 ml',
      price: 80.0,
      tag: 'Soins naturels',
      scent: 'Argan',
      imageVariant: 2,
      imageSrc: 'pp.jpg',
    },
      ]
  const els = {
    productGrid: document.getElementById('productGrid'),
    productTemplate: document.getElementById('productTemplate'),
    filterBtns: Array.from(document.querySelectorAll('[data-filter]')),

    cartBtn: document.getElementById('cartBtn'),
    cartDrawer: document.getElementById('cartDrawer'),
    closeDrawer: document.getElementById('closeDrawer'),
    drawerOverlay: document.getElementById('drawerOverlay'),
    cartItems: document.getElementById('cartItems'),
    cartEmpty: document.getElementById('cartEmpty'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    cartCount: document.getElementById('cartCount'),
    clearCart: document.getElementById('clearCart'),
    checkoutBtn: document.getElementById('checkoutBtn'),

    year: document.getElementById('year'),
    contactForm: document.getElementById('contactForm'),
    formNote: document.getElementById('formNote'),

    bgAudio: document.getElementById('bgAudio'),
    clickAudio: document.getElementById('clickAudio'),
  };


  const state = {
    filter: 'all',
    cart: new Map(), // productId -> qty
  };

function money(n) {
    return `MAD ${n.toFixed(2)}`;
  }

  function getProductById(id) {
    return products.find(p => p.id === id);
  }

  function calcCartSubtotal() {
    let sum = 0;
    for (const [id, qty] of state.cart.entries()) {
      const p = getProductById(id);
      if (p) sum += p.price * qty;
    }
    return sum;
  }

  function cartCount() {
    let total = 0;
    for (const qty of state.cart.values()) total += qty;
    return total;
  }

  function setDrawerOpen(open) {
    els.drawerOverlay.hidden = !open;
    els.cartDrawer.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  }

  function renderCart() {
    els.cartItems.innerHTML = '';

    const count = cartCount();
    els.cartCount.textContent = String(count);

    const subtotal = calcCartSubtotal();
    els.cartSubtotal.textContent = money(subtotal);

    if (count === 0) {
      els.cartEmpty.style.display = 'block';
      return;
    }
    els.cartEmpty.style.display = 'none';

    const items = Array.from(state.cart.entries())
      .map(([id, qty]) => ({ product: getProductById(id), qty }))
      .filter(x => x.product);

    for (const { product, qty } of items) {
      const item = document.createElement('div');
      item.className = 'cart-item';
      const lineTotal = product.price * qty;

      item.innerHTML = `
        <div>
          <strong>${product.title}</strong>
          <div class="muted">${product.size} • ${money(product.price)} each</div>
          <div class="muted">Qty: ${qty}</div>
        </div>
        <div class="line-ctrl">
          <div>
            <div class="line-total">${money(lineTotal)}</div>
            <div class="muted" style="text-align:right">
              <button class="btn" type="button" data-dec style="padding:8px 10px; margin-right:6px">−</button>
              <button class="btn" type="button" data-inc style="padding:8px 10px">+</button>
              <button class="btn" type="button" data-remove style="padding:8px 10px; margin-left:6px">Remove</button>
            </div>
          </div>
        </div>
      `;

      item.querySelector('[data-dec]').addEventListener('click', () => {
        const current = state.cart.get(product.id) ?? 0;
        const nextQty = current - 1;
        if (nextQty <= 0) state.cart.delete(product.id);
        else state.cart.set(product.id, nextQty);
        renderCart();
      });

      item.querySelector('[data-inc]').addEventListener('click', () => {
        const current = state.cart.get(product.id) ?? 0;
        state.cart.set(product.id, current + 1);
        renderCart();
      });

      item.querySelector('[data-remove]').addEventListener('click', () => {
        state.cart.delete(product.id);
        renderCart();
      });

      els.cartItems.appendChild(item);
    }
  }

  function renderProducts() {
    els.productGrid.innerHTML = '';

    // Debug (temporary): helps identify filter mismatch issues
    // console.log('filter:', state.filter);
    // console.log('visibleCount:', products.filter(p => (state.filter === 'all' ? true : p.category === state.filter)).length);




    const visible = products.filter(p => {
      if (state.filter === 'all') return true;
      return p.category === state.filter;
    });

    for (const p of visible) {
      const node = els.productTemplate.content.cloneNode(true);

      node.querySelector('[data-img]').style.background = `
        radial-gradient(80px 60px at 20% 25%, rgba(255,255,255,.24), rgba(255,255,255,0) 55%),
        linear-gradient(180deg, rgba(34,197,94,.18), rgba(34,197,94,.04))
      `;

      // Slight color variation based on imageVariant
      const img = node.querySelector('[data-img]');
      if (p.imageVariant === 2) {
        img.style.background = `radial-gradient(80px 60px at 20% 25%, rgba(255,255,255,.24), rgba(255,255,255,0) 55%),
          linear-gradient(180deg, rgba(245,158,11,.20), rgba(245,158,11,.05))`;
      } else if (p.imageVariant === 3) {
        img.style.background = `radial-gradient(80px 60px at 20% 25%, rgba(255,255,255,.24), rgba(255,255,255,0) 55%),
          linear-gradient(180deg, rgba(56,189,248,.20), rgba(56,189,248,.05))`;
      }

      const realImg = node.querySelector('[data-real-img]');
      if (realImg && p.imageSrc) {
        realImg.src = p.imageSrc;
      }

      node.querySelector('[data-tag]').textContent = p.tag;
      const titleEl = node.querySelector('[data-title]');

      node.querySelector('[data-title]').textContent = p.title;
      // Highlight best-seller: Huil Anti Chute
      if (p.id === 'hair-hydration-rose') {
        titleEl.style.fontSize = '28px';
        titleEl.style.lineHeight = '1.1';

        const card = node.querySelector('.product-card');
        if (card) card.classList.add('is-best-seller');
      }


      node.querySelector('[data-desc]').textContent = p.desc;
      node.querySelector('[data-size]').textContent = p.size;
      node.querySelector('[data-price]').textContent = money(p.price);
      node.querySelector('[data-scent]').textContent = p.scent;

      const qtyValue = node.querySelector('[data-qty-value]');
      const minusBtn = node.querySelector('[data-qty-minus]');
      const plusBtn = node.querySelector('[data-qty-plus]');
      const addBtn = node.querySelector('[data-add]');

      let localQty = 1;
      qtyValue.textContent = String(localQty);

      function setLocalQty(n) {
        localQty = Math.max(1, Math.min(9, n));
        qtyValue.textContent = String(localQty);
      }

      minusBtn.addEventListener('click', () => setLocalQty(localQty - 1));
      plusBtn.addEventListener('click', () => setLocalQty(localQty + 1));

      addBtn.addEventListener('click', () => {
        const current = state.cart.get(p.id) ?? 0;
        state.cart.set(p.id, current + localQty);
        renderCart();
        setDrawerOpen(true);
      });

      // Mark card category for category-specific background (CSS)
      const card = node.querySelector('.product-card');
      if (card) card.setAttribute('data-cat', p.category);

      els.productGrid.appendChild(node);

    }
  }

  function playClick() {
    try {
      if (!els.clickAudio) return;
      els.clickAudio.currentTime = 0;
      els.clickAudio.play().catch(() => {});
    } catch {
      // ignore
    }
  }

  function startBgIfAllowed() {
    try {
      if (!els.bgAudio) return;
      // Many browsers require user interaction before autoplay.
      els.bgAudio.play().catch(() => {});
    } catch {
      // ignore
    }
  }

  function bindUI() {
    for (const btn of els.filterBtns) {
      btn.addEventListener('click', () => {
        startBgIfAllowed();
        playClick();
        els.filterBtns.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        state.filter = btn.getAttribute('data-filter');
        renderProducts();
      });
    }


    els.cartBtn.addEventListener('click', () => {
      startBgIfAllowed();
      playClick();
      renderCart();
      setDrawerOpen(true);
    });

    els.closeDrawer.addEventListener('click', () => {
      startBgIfAllowed();
      playClick();
      setDrawerOpen(false);
    });
    els.drawerOverlay.addEventListener('click', () => {
      startBgIfAllowed();
      playClick();
      setDrawerOpen(false);
    });

    els.clearCart.addEventListener('click', () => {
      startBgIfAllowed();
      playClick();
      state.cart.clear();
      renderCart();
    });

    els.checkoutBtn.addEventListener('click', () => {
      startBgIfAllowed();
      playClick();
      if (state.cart.size === 0) return;


      const subtotal = money(calcCartSubtotal());
      const items = cartCount();
      const phone = '060668840';
      const message = 'welcom to our oil stor you can find your best for your hair';

      alert(`Checkout (demo)\n\nItems: ${items}\nSubtotal: ${subtotal}\n\nSending message to ${phone}:\n${message}`);

      // Auto-open WhatsApp with the prefilled message (best-effort demo)
      const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener');

      state.cart.clear();
      renderCart();
      setDrawerOpen(false);
    });

    // Contact form demo
    els.contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = new FormData(els.contactForm);
      const name = String(form.get('name') || '').trim();
      const email = String(form.get('email') || '').trim();

      els.formNote.textContent = `Thanks, ${name || 'friend'}! We’ll reach out at ${email || 'your email'} (demo).`;
      els.contactForm.reset();
    });

    els.year.textContent = String(new Date().getFullYear());

    // Smooth scroll for buttons with hash
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // Initial render
  renderProducts();
  renderCart();
  bindUI();
})();

