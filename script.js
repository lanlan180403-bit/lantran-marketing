/* ==========================================================================
   LAN TRẦN PORTFOLIO — INTERACTIVE BEHAVIORS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Channel Tabs (Facebook / Google / TikTok)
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

  // 2. Design & Publication Purpose Filter (Default = All 4 groups stacked)
  const designTabs = document.querySelectorAll('.design-tab');
  const designGroupsWrap = document.getElementById('designGroups');
  const designGroups = document.querySelectorAll('.design-group');

  designTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.design;
      designTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      const isAll = target === 'all';
      designGroupsWrap?.classList.toggle('is-filtered', !isAll);
      designGroups.forEach((group) => {
        const visible = isAll || group.dataset.group === target;
        group.classList.toggle('is-hidden', !visible);
      });
    });
  });

  // 3. Fullscreen Image & Multi-Slide Album Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxCounter = document.getElementById('lightboxCounter');

  const albums = {
    'sohobi-knowledge': [
      {
        src: 'assets/album-sohobi-1.webp',
        caption: 'SOHOBI Lighting (1/6) — Ảnh bìa album kiến thức: Công suất & góc chiếu chuẩn cho đèn pha chiếu sáng ngoài trời.'
      },
      {
        src: 'assets/album-sohobi-2.webp',
        caption: 'SOHOBI Lighting (2/6) — Bảng xác định công suất đèn pha ngoài trời theo chiều cao lắp đặt (4–12m ↔ 50–300W).'
      },
      {
        src: 'assets/album-sohobi-3.webp',
        caption: 'SOHOBI Lighting (3/6) — Tiêu chuẩn độ rọi (Lux) cho từng khu vực kho bãi, bốc xếp, đường nội bộ (TCVN 7114-3 · EN 12464-2 · IES).'
      },
      {
        src: 'assets/album-sohobi-4.webp',
        caption: 'SOHOBI Lighting (4/6) — Cách chọn góc chiếu đèn pha: 30°–60° chiếu xa tập trung vs 90°–120° chiếu rộng đồng đều.'
      },
      {
        src: 'assets/album-sohobi-5.webp',
        caption: 'SOHOBI Lighting (5/6) — Cách kết hợp công suất & góc chiếu để giảm số lượng đèn và tối ưu điện năng.'
      },
      {
        src: 'assets/album-sohobi-6.webp',
        caption: 'SOHOBI Lighting (6/6) — 3 lỗi kỹ thuật cần tránh khi chọn công suất và góc chiếu đèn pha ngoài trời.'
      }
    ],
    'lighting-proposal': [
      {
        src: 'assets/proposal-lighting-1.webp',
        caption: 'Lighting Design Proposal · Phú Cường Palace × Hoàng Gia Lighting — Trang bìa hồ sơ đề xuất phương án chiếu sáng.'
      },
      {
        src: 'assets/proposal-lighting-5.webp',
        caption: 'Lighting Design Proposal (Trang 05) — Vật liệu hoàn thiện: mâm đèn vàng hồng bóng, cánh bướm thủy tinh & inox, bóng COB 3 chế độ.'
      },
      {
        src: 'assets/proposal-lighting-7.webp',
        caption: 'Lighting Design Proposal (Trang 07) — Phương án đèn đứng Sảnh chờ tầng 1 kèm kích thước, vật liệu và phối cảnh.'
      },
      {
        src: 'assets/proposal-lighting-9.webp',
        caption: 'Lighting Design Proposal (Trang 09) — Phương án 2 đèn vách nhựa Resin vân đá cho Sảnh chờ tầng 1 & 2.'
      },
      {
        src: 'assets/proposal-lighting-11.webp',
        caption: 'Lighting Design Proposal (Trang 11) — Phương án 2 đèn thả khung kim loại xi & giấy cho Sảnh chờ tầng 1.'
      },
      {
        src: 'assets/proposal-lighting-18.webp',
        caption: 'Lighting Design Proposal (Trang 18) — Phương án 1 đèn vách thủy tinh SL 14 cho Sảnh tiệc tầng 2.'
      }
    ],
    'landing-hoanggia': [
      {
        src: 'assets/landing-hoanggia-khuyenmai.webp',
        caption: 'Landing Page Hoàng Gia Lighting (1/4) — Màn hình mở đầu chiến dịch Cuối năm sắm đèn · Mua 1 tặng 1.'
      },
      {
        src: 'assets/landing-hoanggia-2.webp',
        caption: 'Landing Page Hoàng Gia Lighting (2/4) — Khu vực Quà tặng theo hóa đơn kèm ô tra cứu quà theo ngân sách.'
      },
      {
        src: 'assets/landing-hoanggia-3.webp',
        caption: 'Landing Page Hoàng Gia Lighting (3/4) — Quy trình 4 bước từ đặt đơn, khảo sát đến lắp đặt hoàn thiện.'
      },
      {
        src: 'assets/landing-hoanggia-4.webp',
        caption: 'Landing Page Hoàng Gia Lighting (4/4) — Bảng sản phẩm Quạt trần kèm thông số kỹ thuật, giá ưu đãi và nút thêm vào đơn.'
      }
    ]
  };

  let activeAlbum = null;
  let activeAlbumIndex = 0;

  const renderLightboxFrame = () => {
    if (!activeAlbum) return;
    const item = activeAlbum[activeAlbumIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;
    if (lightboxCounter) {
      lightboxCounter.textContent = `Ảnh ${activeAlbumIndex + 1} / ${activeAlbum.length}`;
      lightboxCounter.hidden = false;
    }
    if (lightboxPrev) lightboxPrev.hidden = false;
    if (lightboxNext) lightboxNext.hidden = false;
  };

  const openLightbox = (src, caption) => {
    activeAlbum = null;
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Hình ảnh dự án';
    lightboxCaption.textContent = caption || '';
    if (lightboxCounter) lightboxCounter.hidden = true;
    if (lightboxPrev) lightboxPrev.hidden = true;
    if (lightboxNext) lightboxNext.hidden = true;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const openAlbumLightbox = (albumKey, startIndex = 0) => {
    const list = albums[albumKey];
    if (!list || !list.length) return;
    activeAlbum = list;
    activeAlbumIndex = Math.max(0, Math.min(startIndex, list.length - 1));
    renderLightboxFrame();
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const stepAlbum = (delta) => {
    if (!activeAlbum) return;
    activeAlbumIndex = (activeAlbumIndex + delta + activeAlbum.length) % activeAlbum.length;
    renderLightboxFrame();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    activeAlbum = null;
  };

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(el.dataset.lightbox, el.dataset.caption);
    });
  });

  document.querySelectorAll('[data-album]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number.parseInt(el.dataset.albumIndex || '0', 10) || 0;
      openAlbumLightbox(el.dataset.album, idx);
    });
  });

  lightboxPrev?.addEventListener('click', (e) => {
    e.stopPropagation();
    stepAlbum(-1);
  });

  lightboxNext?.addEventListener('click', (e) => {
    e.stopPropagation();
    stepAlbum(1);
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && activeAlbum) stepAlbum(-1);
    if (e.key === 'ArrowRight' && activeAlbum) stepAlbum(1);
  });

  // 4. Interactive Brief Composer (Static-friendly Email & Zalo flow)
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
    const services = selected.length ? selected.join(', ') : 'Hỗ trợ Digital Marketing';
    const name = document.getElementById('clientName').value.trim() || '(Chưa nhập tên)';
    const contact = document.getElementById('clientContact').value.trim() || '(Chưa nhập liên hệ)';
    const note = document.getElementById('clientNote').value.trim() || 'Mong muốn trao đổi chi tiết hơn về đầu việc và báo giá.';

    return `Chào Lan Trần,\n\nMình muốn trao đổi job Freelance Digital Marketing:\n- Tên / Shop: ${name}\n- Liên hệ: ${contact}\n- Hạng mục cần hỗ trợ: ${services}\n- Chi tiết: ${note}`;
  };

  briefForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const subject = encodeURIComponent('[Job Freelance] Trao đổi hợp tác Digital Marketing');
    const body = encodeURIComponent(buildBriefText());
    briefFeedback.textContent = 'Đang mở ứng dụng Email với nội dung đã điền sẵn...';
    window.location.href = `mailto:lanlan180403@gmail.com?subject=${subject}&body=${body}`;
  });

  copyZaloBtn?.addEventListener('click', async () => {
    const text = buildBriefText();
    try {
      await navigator.clipboard.writeText(text);
      briefFeedback.textContent = 'Đã sao chép nội dung! Đang mở Zalo 0399 770 418 để bạn dán gửi ngay.';
    } catch {
      briefFeedback.textContent = 'Đang mở Zalo 0399 770 418 — bạn có thể nhắn trực tiếp cho Lan Trần nhé.';
    }
    window.open('https://zalo.me/0399770418', '_blank', 'noopener');
  });

  // 5. Gentle Scroll Reveal with guaranteed visibility on hash jumps & fast scroll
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
