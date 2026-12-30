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

  // 2. Design & Publication Purpose Tabs (Section 04)
  const designTabs = document.querySelectorAll('.design-tab');
  const designPanels = document.querySelectorAll('.design-panel');

  designTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.design;
      designTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      designPanels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.id === `design-panel-${target}`);
      });
    });
  });

  // 3. Fullscreen Image Lightbox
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
