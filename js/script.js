document.addEventListener('DOMContentLoaded', () => {
  const burgerBtn = document.getElementById('burgerBtn');
  const mainNav = document.getElementById('mainNav');

  if (burgerBtn && mainNav) {
    burgerBtn.addEventListener('click', () => {
      mainNav.classList.toggle('open');
      burgerBtn.classList.toggle('active');
    });
  }

  const cards = document.querySelectorAll('.card, .benefit-item');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  const bookingForm = document.getElementById('bookingForm');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameInput = document.getElementById('userName');
      const phoneInput = document.getElementById('userPhone');
      const dateInput = document.getElementById('startDate');
      const tariffSelect = document.getElementById('tariffSelect');

      const nameError = document.getElementById('nameError');
      const phoneError = document.getElementById('phoneError');
      const dateError = document.getElementById('dateError');
      const formSuccess = document.getElementById('formSuccess');

      nameError.textContent = '';
      phoneError.textContent = '';
      dateError.textContent = '';
      formSuccess.style.display = 'none';

      let isValid = true;

      if (nameInput.value.trim().length < 2) {
        nameError.textContent = 'Введите имя (минимум 2 символа).';
        isValid = false;
      }

      if (phoneInput.value.trim().length < 5) {
        phoneError.textContent = 'Укажите корректный телефон или ник в Telegram.';
        isValid = false;
      }

      if (!dateInput.value) {
        dateError.textContent = 'Выберите желаемую дату посещения.';
        isValid = false;
      }

      if (isValid) {
        const tariffName = tariffSelect.options[tariffSelect.selectedIndex].text;
        formSuccess.textContent = `Спасибо, ${nameInput.value.trim()}! Заявка на «${tariffName}» (${dateInput.value}) принята. Менеджер свяжется с вами в течение 10 минут.`;
        formSuccess.style.display = 'block';
        bookingForm.reset();
      }
    });
  }
});
