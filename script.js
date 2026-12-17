/* ==========================================================================
   LAN TRẦN PORTFOLIO — INTERACTIVE BEHAVIORS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('main section[id]');

  // 1. Sticky header scroll state & active nav highlight
  const onScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }

    let current = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (window.scrollY >= top) {
        current = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${current}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Mobile drawer navigation
  const mobileDrawer = document.getElementById('mobileDrawer');
  const menuOpenBtn = document.getElementById('menuOpenBtn');
  const menuCloseBtn = document.getElementById('menuCloseBtn');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const toggleDrawer = (open) => {
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuOpenBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  menuOpenBtn?.addEventListener('click', () => toggleDrawer(true));
  menuCloseBtn?.addEventListener('click', () => toggleDrawer(false));
  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) toggleDrawer(false);
  });
  drawerLinks.forEach((a) => a.addEventListener('click', () => toggleDrawer(false)));

  // 3. Channel Tabs (Facebook / Google / TikTok)
  const channelTabs = document.querySelectorAll('.channel-tab');
  const channelPanels = document.querySelectorAll('.channel-panel');

  channelTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.channel;
      channelTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      channelPanels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.id === `panel-${target}`);
      });
    });
  });

  // 4. Design Gallery Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      galleryItems.forEach((item) => {
        const match = cat === 'all' || item.dataset.category === cat;
        item.classList.toggle('is-hidden', !match);
      });
    });
  });

  // 5. Fullscreen Image Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  const openLightbox = (src, caption) => {
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Hình ảnh dự án';
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(el.dataset.lightbox, el.dataset.caption);
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  // 6. Interactive Brief Composer (Static-friendly Email & Zalo flow)
  const serviceChips = document.querySelectorAll('.service-chip');
  const briefForm = document.getElementById('briefForm');
  const copyZaloBtn = document.getElementById('copyZaloBtn');
  const briefFeedback = document.getElementById('briefFeedback');

  serviceChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('is-selected');
    });
  });

  const buildBriefText = () => {
    const selected = Array.from(document.querySelectorAll('.service-chip.is-selected'))
      .map((c) => c.dataset.service);
    const services = selected.length ? selected.join(', ') : 'Tư vấn Digital Marketing';
    const name = document.getElementById('clientName').value.trim() || '(Chưa nhập tên)';
    const contact = document.getElementById('clientContact').value.trim() || '(Chưa nhập liên hệ)';
    const note = document.getElementById('clientNote').value.trim() || 'Mong muốn trao đổi chi tiết hơn về kế hoạch và báo giá.';

    return `Chào Lan Trần,\n\nMình muốn trao đổi hợp tác Freelance Digital Marketing:\n- Khách hàng / Thương hiệu: ${name}\n- Liên hệ: ${contact}\n- Hạng mục quan tâm: ${services}\n- Chi tiết nhu cầu: ${note}`;
  };

  briefForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const subject = encodeURIComponent('[Brief Dự Án] Trao đổi hợp tác Digital Marketing');
    const body = encodeURIComponent(buildBriefText());
    briefFeedback.textContent = 'Đang mở ứng dụng Email với nội dung Brief đã điền sẵn...';
    window.location.href = `mailto:lanlan180403@gmail.com?subject=${subject}&body=${body}`;
  });

  copyZaloBtn?.addEventListener('click', async () => {
    const text = buildBriefText();
    try {
      await navigator.clipboard.writeText(text);
      briefFeedback.textContent = 'Đã sao chép nội dung Brief! Đang mở Zalo 0399 770 418 để bạn dán gửi ngay.';
    } catch {
      briefFeedback.textContent = 'Đang mở Zalo 0399 770 418 — bạn có thể nhắn trực tiếp cho Lan Trần nhé.';
    }
    window.open('https://zalo.me/0399770418', '_blank', 'noopener');
  });

  // 7. Gentle Scroll Reveal with guaranteed visibility on hash jumps & fast scroll
  const revealEls = Array.from(document.querySelectorAll('.reveal:not(.is-visible)'));
  const revealInViewport = () => {
    const threshold = window.innerHeight + 60;
    revealEls.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        const rect = el.getBoundingClientRect();
        if (rect.top < threshold) {
          el.classList.add('is-visible');
        }
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
    window.addEventListener('scroll', revealInViewport, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(revealInViewport, 80));
    revealInViewport();
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
});
