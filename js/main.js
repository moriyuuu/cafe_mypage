document.addEventListener('DOMContentLoaded', () => {
    // 1. 曜日に応じた本日の営業状況・時間の自動更新
    const hoursText = document.getElementById('today-hours-text');
    const seatBadge = document.getElementById('seat-status-badge');
    const dayOfWeek = new Date().getDay(); // 0:日, 1:月, ..., 6:土
  
    if (hoursText && seatBadge) {
      if (dayOfWeek === 1) {
        hoursText.textContent = '本日は定休日です（毎週月曜定休）';
        seatBadge.textContent = '定休日';
        seatBadge.style.backgroundColor = '#ebe8e3';
        seatBadge.style.color = '#504442';
      } else if (dayOfWeek === 0 || dayOfWeek === 6) {
        hoursText.textContent = '本日営業中：08:30 - 19:00';
        seatBadge.textContent = '空席あり';
      } else {
        hoursText.textContent = '本日営業中：09:00 - 18:30';
        seatBadge.textContent = '空席あり';
      }
    }
  
    // 2. 予約フォームのデフォルト日付を「今日」に設定
    const dateInput = document.getElementById('reserve-date');
    if (dateInput) {
      const todayIso = new Date().toISOString().split('T')[0];
      dateInput.value = todayIso;
      dateInput.min = todayIso;
    }
  
    // 3. WEB予約モーダルの開閉制御
    const modal = document.getElementById('reserve-modal');
    const openButtons = document.querySelectorAll('.open-reserve-modal');
    const closeButton = document.querySelector('.modal-close');
  
    const openModal = () => {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    };
  
    const closeModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    };
  
    openButtons.forEach((btn) => btn.addEventListener('click', openModal));
    if (closeButton) closeButton.addEventListener('click', closeModal);
  
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }
  
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  
    // 4. 予約送信処理
    const reserveForm = document.getElementById('reserve-form');
    if (reserveForm) {
      reserveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const date = document.getElementById('reserve-date').value;
        const time = document.getElementById('reserve-time').value;
        const guests = document.getElementById('reserve-guests').value;
        const seat = document.getElementById('reserve-seat').value;
  
        alert(`以下の内容でWEB予約を承りました。\n\n日時：${date} ${time}\n人数：${guests}\nお席：${seat}`);
        closeModal();
      });
    }
  });
  