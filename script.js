/* =========================================================
   SARITA & JOSMY CAFÉ — JavaScript Premium
   Autor: Frontend Senior · 2026
   Vanilla JS optimizado · Módulo IIFE
   ========================================================= */

(() => {
    'use strict';

    /* =====================================================
       1. DATOS
       ===================================================== */

    // Base de imágenes optimizadas Unsplash
    const U = (id, w = 500) => `https://images.unsplash.com/${id}?w=${w}&auto=format&fit=crop&q=80`;

    const PRODUCTS = {
        cafes: [
            { name: 'Espresso',     desc: 'Café puro de sabor intenso y aromático.',           price: 15, img: U('photo-1510707577719-ae7c14805e3a'), badge: 'Clásico' },
            { name: 'Capuccino',    desc: 'Espresso con leche vaporizada y espuma cremosa.',   price: 22, img: U('photo-1572442388796-11668a67e53d'), badge: 'Popular' },
            { name: 'Latte',        desc: 'Suave combinación de espresso y leche cremosa.',     price: 20, img: U('photo-1561047029-3000c68339ca') },
            { name: 'Mocaccino',    desc: 'Espresso, chocolate y leche vaporizada.',            price: 25, img: U('photo-1578314675249-a6910f80cc4e'), badge: 'Dulce' },
            { name: 'Americano',    desc: 'Espresso diluido con agua caliente.',                price: 18, img: U('photo-1497935586351-b67a49e012bf') },
            { name: 'Macchiato',    desc: 'Espresso con una pizca de espuma de leche.',         price: 20, img: U('photo-1534687941688-651ccaafbff8') }
        ],
        postres: [
            { name: 'Cheesecake',   desc: 'Tarta cremosa de queso con salsa de frutos rojos.',  price: 30, img: U('photo-1533134242443-d4fd215305ad'), badge: 'Top' },
            { name: 'Brownie',      desc: 'Denso brownie de chocolate con nueces.',             price: 25, img: U('photo-1606313564200-e75d5e30476c') },
            { name: 'Pie de Limón', desc: 'Refrescante pie de limón con merengue tostado.',     price: 28, img: U('photo-1519915028121-7d3463d20b13') },
            { name: 'Tiramisú',     desc: 'Postre italiano con mascarpone, café y cacao.',      price: 32, img: U('photo-1571877227200-a0d98ea607e9'), badge: 'Artesanal' }
        ],
        frias: [
            { name: 'Frappé',       desc: 'Café frío batido con hielo y crema.',                price: 28, img: U('photo-1461023058943-07fcbe16d735'), badge: 'Frío' },
            { name: 'Milkshake',    desc: 'Batido cremoso de vainilla, fresa o chocolate.',     price: 26, img: U('photo-1572490122747-3968b75cc699') },
            { name: 'Smoothie',     desc: 'Bebida de frutas naturales con yogurt.',             price: 24, img: U('photo-1502741224143-90386d7f8c82'), badge: 'Saludable' },
            { name: 'Limonada',     desc: 'Refrescante limonada natural con hierbabuena.',      price: 18, img: U('photo-1523371683702-1c14b9a5b2f5') }
        ],
        reposteria: [
            { name: 'Croissant',    desc: 'Hojaldre francés dorado y crujiente.',               price: 15, img: U('photo-1555507036-ab1f4038808a'), badge: 'Del horno' },
            { name: 'Muffin',       desc: 'Muffin esponjoso de arándanos o chocolate.',         price: 14, img: U('photo-1607958996333-41aef7caefaa') },
            { name: 'Dona',         desc: 'Dona glaseada con toppings coloridos.',              price: 12, img: U('photo-1551024601-bec78aea704b'), badge: 'Kids' },
            { name: 'Cupcake',      desc: 'Cupcake esponjoso decorado con buttercream.',        price: 18, img: U('photo-1519869325930-281384150729') }
        ]
    };

    const GALLERY = [
        { src: U('photo-1509042239860-f550ce710b93', 700), cap: 'Latte art perfecto' },
        { src: U('photo-1554118811-1e0d58224f24', 700), cap: 'Nuestro acogedor interior' },
        { src: U('photo-1495474472287-4d71bcdd2085', 700), cap: 'Barista en acción' },
        { src: U('photo-1533134242443-d4fd215305ad', 700), cap: 'Cheesecake artesanal' },
        { src: U('photo-1521017432531-fbd92d768814', 700), cap: 'Mesa preparada' },
        { src: U('photo-1517701550927-30cf4ba1dba5', 700), cap: 'Café en grano' },
        { src: U('photo-1541167760496-1628856ab772', 700), cap: 'Desayunos completos' },
        { src: U('photo-1571877227200-a0d98ea607e9', 700), cap: 'Tiramisú clásico' },
        { src: U('photo-1461023058943-07fcbe16d735', 700), cap: 'Bebidas frías' },
        { src: U('photo-1600093463592-8e36ae95ef56', 700), cap: 'Decoración elegante' },
        { src: U('photo-1442512595331-e89e73853f31', 700), cap: 'Momentos únicos' },
        { src: U('photo-1555507036-ab1f4038808a', 700), cap: 'Croissants recién hechos' }
    ];

    /* =====================================================
       2. HELPERS
       ===================================================== */
    const $  = (s, ctx = document) => ctx.querySelector(s);
    const $$ = (s, ctx = document) => ctx.querySelectorAll(s);
    const svgUse = id => `<svg viewBox="0 0 24 24"><use href="#${id}"/></svg>`;

    /* =====================================================
       3. LOADER
       ===================================================== */
    window.addEventListener('load', () => {
        setTimeout(() => $('#loader')?.classList.add('hide'), 1200);
    });

    /* =====================================================
       4. NAVEGACIÓN SPA
       ===================================================== */
    const pages    = $$('.page');
    const navMenu  = $('#navMenu');
    const navToggle = $('#navToggle');

    const navigateTo = pageId => {
        pages.forEach(p => p.classList.remove('active'));
        const target = $(`#page-${pageId}`);
        if (!target) return;
        target.classList.add('active');
        $$('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.page === pageId));
        closeMobileMenu();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        requestAnimationFrame(() => setTimeout(observeReveals, 80));
    };

    document.addEventListener('click', e => {
        const el = e.target.closest('[data-page]');
        if (el) { e.preventDefault(); navigateTo(el.dataset.page); }
    });

    /* =====================================================
       5. NAVBAR SCROLL + SCROLL-TOP
       ===================================================== */
    const navbar    = $('#navbar');
    const scrollTop = $('#scrollTop');

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            const y = window.scrollY;
            navbar.classList.toggle('scrolled', y > 40);
            scrollTop.classList.toggle('show', y > 500);
            ticking = false;
        });
    }, { passive: true });

    scrollTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    /* =====================================================
       6. MENÚ HAMBURGUESA
       ===================================================== */
    navToggle.addEventListener('click', () => {
        const open = navMenu.classList.toggle('open');
        navToggle.classList.toggle('active', open);
        navToggle.setAttribute('aria-expanded', open);
        document.body.classList.toggle('no-scroll', open);
    });

    function closeMobileMenu() {
        navMenu.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('no-scroll');
    }

    document.addEventListener('click', e => {
        if (navMenu.classList.contains('open') &&
            !navMenu.contains(e.target) &&
            !navToggle.contains(e.target)) closeMobileMenu();
    });

    /* =====================================================
       7. MENÚ DINÁMICO
       ===================================================== */
    const menuGrid = $('#menuGrid');
    const menuTabs = $$('.menu-tab');

    function renderMenu(category) {
        const items = PRODUCTS[category] || [];
        menuGrid.innerHTML = items.map((p, i) => `
            <article class="product-card" style="animation-delay:${i * 0.08}s">
                <div class="product-img">
                    <img src="${p.img}" alt="${p.name}" loading="lazy">
                    ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
                </div>
                <div class="product-body">
                    <h3 class="product-name">${p.name}</h3>
                    <p class="product-desc">${p.desc}</p>
                    <div class="product-footer">
                        <span class="product-price">Bs ${p.price}</span>
                        <button class="btn-add" data-name="${p.name}" data-price="${p.price}" data-img="${p.img}" aria-label="Agregar ${p.name}">
                            <span>+ Agregar</span>
                        </button>
                    </div>
                </div>
            </article>
        `).join('');
    }

    menuTabs.forEach(tab => tab.addEventListener('click', () => {
        menuTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderMenu(tab.dataset.category);
    }));
    renderMenu('cafes');

    /* =====================================================
       8. GALERÍA
       ===================================================== */
    const galleryGrid = $('#galleryGrid');
    galleryGrid.innerHTML = GALLERY.map((g, i) => `
        <div class="gallery-item" data-index="${i}" role="button" aria-label="Ver ${g.cap}">
            <img src="${g.src}" alt="${g.cap}" loading="lazy">
            <span class="zoom-btn">${svgUse('i-zoom')}</span>
        </div>
    `).join('');

    /* =====================================================
       9. LIGHTBOX
       ===================================================== */
    const lb       = $('#lightbox');
    const lbImg    = $('#lightboxImg');
    const lbCap    = $('#lightboxCaption');
    let lbIndex    = 0;

    const openLB = i => {
        lbIndex = i;
        const it = GALLERY[i];
        lbImg.src = it.src; lbImg.alt = it.cap;
        lbCap.textContent = it.cap;
        lb.classList.add('active');
        document.body.classList.add('no-scroll');
    };
    const closeLB = () => { lb.classList.remove('active'); document.body.classList.remove('no-scroll'); };
    const navLB   = d => openLB((lbIndex + d + GALLERY.length) % GALLERY.length);

    galleryGrid.addEventListener('click', e => {
        const it = e.target.closest('.gallery-item');
        if (it) openLB(+it.dataset.index);
    });
    $('#lightboxClose').addEventListener('click', closeLB);
    $('#lightboxPrev').addEventListener('click', () => navLB(-1));
    $('#lightboxNext').addEventListener('click', () => navLB(1));
    lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
    document.addEventListener('keydown', e => {
        if (!lb.classList.contains('active')) return;
        if (e.key === 'Escape')     closeLB();
        if (e.key === 'ArrowLeft')  navLB(-1);
        if (e.key === 'ArrowRight') navLB(1);
    });

    /* =====================================================
       10. TABLA DE PRECIOS
       ===================================================== */
    const pricingBody = $('#pricingBody');
    const CAT_MAP = {
        cafes: 'Café', postres: 'Postre', frias: 'Bebida fría', reposteria: 'Repostería'
    };
    const all = [];
    Object.keys(PRODUCTS).forEach(cat => PRODUCTS[cat].forEach(p => all.push({ ...p, cat: CAT_MAP[cat] })));
    // Extras
    [
        { name: 'Chocolate Caliente', desc: 'Cremoso chocolate belga con nubes.',         price: 22, cat: 'Café' },
        { name: 'Té Chai Latte',      desc: 'Té especiado con leche vaporizada.',         price: 20, cat: 'Café' },
        { name: 'Waffle con Nutella', desc: 'Waffle recién hecho con Nutella y fresas.',  price: 30, cat: 'Postre' },
        { name: 'Panini Caprese',     desc: 'Panini con tomate, mozzarella y albahaca.',  price: 28, cat: 'Repostería' }
    ].forEach(e => all.push(e));

    pricingBody.innerHTML = all.map(p => `
        <tr>
            <td><strong>${p.name}</strong></td>
            <td class="cat-cell">${p.cat}</td>
            <td>${p.desc}</td>
            <td class="price-cell">Bs ${p.price}</td>
        </tr>
    `).join('');

    /* =====================================================
       11. CONTADOR ANIMADO
       ===================================================== */
    function animateCounter(el) {
        const target = +el.dataset.count;
        const dur = 2000, start = performance.now();
        const tick = now => {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.floor(eased * target).toLocaleString();
            if (p < 1) requestAnimationFrame(tick);
            else el.textContent = target.toLocaleString() + '+';
        };
        requestAnimationFrame(tick);
    }

    /* =====================================================
       12. INTERSECTION OBSERVER
       ===================================================== */
    let revObs;
    function observeReveals() {
        if (revObs) revObs.disconnect();
        revObs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (!e.isIntersecting) return;
                e.target.classList.add('visible');
                if (e.target.classList.contains('hero-stats')) {
                    $$('.stat-num', e.target).forEach(animateCounter);
                }
                revObs.unobserve(e.target);
            });
        }, { threshold: .15, rootMargin: '0px 0px -50px 0px' });

        $$('.reveal,.reveal-left,.reveal-right,.reveal-top,.reveal-bottom,.hero-stats')
            .forEach(el => revObs.observe(el));
    }
    observeReveals();

    /* =====================================================
       13. FORMULARIO
       ===================================================== */
    const form = $('#contactForm');
    const formSuccess = $('#formSuccess');

    const validators = {
        name:    v => v.trim().length >= 3                       || 'Ingresa al menos 3 caracteres.',
        email:   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())|| 'Correo inválido.',
        phone:   v => /^[+\d\s()-]{7,15}$/.test(v.trim())        || 'Teléfono inválido.',
        message: v => v.trim().length >= 10                      || 'Mensaje muy corto (mín. 10 caracteres).'
    };

    function validateField(field) {
        const input = form[field];
        const errEl = form.querySelector(`[data-error="${field}"]`);
        const res = validators[field](input.value);
        if (res === true) { input.classList.remove('error'); errEl.textContent = ''; return true; }
        input.classList.add('error'); errEl.textContent = res; return false;
    }

    Object.keys(validators).forEach(f => {
        const inp = form[f];
        inp.addEventListener('blur', () => validateField(f));
        inp.addEventListener('input', () => { if (inp.classList.contains('error')) validateField(f); });
    });

    form.addEventListener('submit', e => {
        e.preventDefault();
        const ok = Object.keys(validators).every(validateField);
        if (ok) {
            formSuccess.classList.add('show');
            form.reset();
            showToast('Mensaje enviado correctamente');
            setTimeout(() => formSuccess.classList.remove('show'), 5000);
        } else {
            showToast('Revisa los campos del formulario', 'error');
        }
    });

    /* =====================================================
       14. TOAST
       ===================================================== */
    const toast = $('#toast');
    const toastMsg = toast.querySelector('.toast-msg');
    let toastTimer;
    function showToast(msg, type = 'success') {
        toastMsg.textContent = msg;
        toast.classList.toggle('error', type === 'error');
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
    }

    /* =====================================================
       15. CARRITO
       ===================================================== */
    const cart = [];
    const cartDrawer  = $('#cartDrawer');
    const cartOverlay = $('#cartOverlay');
    const cartItemsEl = $('#cartItems');
    const cartCountEl = $('#cartCount');
    const cartTotalEl = $('#cartTotal');
    const navCart     = $('#navCart');

    const openCart  = () => { cartDrawer.classList.add('open'); cartOverlay.classList.add('show'); };
    const closeCart = () => { cartDrawer.classList.remove('open'); cartOverlay.classList.remove('show'); };
    navCart.addEventListener('click', openCart);
    $('#cartClose').addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    function renderCart() {
        if (!cart.length) {
            cartItemsEl.innerHTML = '<p class="cart-empty">Tu carrito está vacío</p>';
        } else {
            cartItemsEl.innerHTML = cart.map((it, i) => `
                <div class="cart-item">
                    <img src="${it.img}" alt="${it.name}">
                    <div class="cart-item-info">
                        <h5>${it.name}</h5>
                        <p>Bs ${it.price} × ${it.qty} = Bs ${it.price * it.qty}</p>
                    </div>
                    <button class="cart-item-remove" data-remove="${i}" aria-label="Eliminar">${svgUse('i-close')}</button>
                </div>
            `).join('');
        }
        const total = cart.reduce((s, it) => s + it.price * it.qty, 0);
        cartTotalEl.textContent = `Bs ${total}`;
        cartCountEl.textContent = cart.reduce((s, it) => s + it.qty, 0);
    }

    document.addEventListener('click', e => {
        const add = e.target.closest('.btn-add');
        if (add) {
            const { name, price, img } = add.dataset;
            const ex = cart.find(x => x.name === name);
            if (ex) ex.qty++;
            else cart.push({ name, price: +price, img, qty: 1 });
            renderCart();
            showToast(`${name} agregado al carrito`);
            navCart.animate([
                { transform: 'scale(1)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }
            ], { duration: 400, easing: 'ease' });
        }
        const rm = e.target.closest('[data-remove]');
        if (rm) { cart.splice(+rm.dataset.remove, 1); renderCart(); }
    });

    $('#cartCheckout').addEventListener('click', () => {
        if (!cart.length) return showToast('Tu carrito está vacío', 'error');
        showToast('¡Pedido confirmado! Te contactaremos pronto');
        cart.length = 0; renderCart(); closeCart();
    });

    /* =====================================================
       16. RIPPLE EFFECT
       ===================================================== */
    document.addEventListener('click', e => {
        const btn = e.target.closest('.ripple');
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        const r = document.createElement('span');
        r.className = 'ripple-effect';
        r.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
        btn.appendChild(r);
        setTimeout(() => r.remove(), 700);
    });

    /* =====================================================
       17. PARTÍCULAS CANVAS
       ===================================================== */
    (function particles() {
        const canvas = $('#particles-canvas');
        const ctx = canvas.getContext('2d');
        let W, H, list = [];
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) return;

        const resize = () => {
            W = canvas.width  = innerWidth;
            H = canvas.height = innerHeight;
        };
        addEventListener('resize', resize, { passive: true });
        resize();

        class P {
            constructor() { this.reset(true); }
            reset(first) {
                this.x = Math.random() * W;
                this.y = first ? Math.random() * H : H + 20;
                this.s = Math.random() * 3.5 + 1;
                this.v = Math.random() * .6 + .2;
                this.o = Math.random() * .5 + .2;
                this.c = ['#F8BBD0', '#EC407A', '#FCE4EC'][Math.floor(Math.random() * 3)];
                this.sw = Math.random() * 2 - 1;
            }
            update() {
                this.y -= this.v;
                this.x += Math.sin(this.y * .01) * this.sw * .3;
                if (this.y < -20) this.reset(false);
            }
            draw() {
                ctx.globalAlpha = this.o;
                ctx.fillStyle = this.c;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.s, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const n = innerWidth < 768 ? 22 : 45;
        for (let i = 0; i < n; i++) list.push(new P());

        (function loop() {
            ctx.clearRect(0, 0, W, H);
            list.forEach(p => { p.update(); p.draw(); });
            requestAnimationFrame(loop);
        })();
    })();

    /* =====================================================
       18. INIT
       ===================================================== */
    renderCart();
    console.log('%c☕ Sarita & Josmy Café', 'color:#EC407A;font-size:20px;font-weight:bold;font-family:serif;');
    console.log('%c"Sabor que enamora en cada taza"', 'color:#F8BBD0;font-size:14px;font-style:italic');

})();
