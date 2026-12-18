document.addEventListener('DOMContentLoaded', () => {
  const burgerBtn = document.getElementById('burgerBtn');
  const mainNav = document.getElementById('mainNav');

  if (burgerBtn && mainNav) {
    burgerBtn.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });
  }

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
