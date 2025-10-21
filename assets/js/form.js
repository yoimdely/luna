(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const feedback = form.querySelector('.form-feedback');
  const submitButton = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const endpoint = LUNA_CONFIG.formEndpoint;

    submitButton.disabled = true;
    submitButton.textContent = 'Sending…';
    feedback.textContent = '';
    feedback.classList.remove('success', 'error');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      form.reset();
      feedback.textContent = 'Thank you. We will get in touch within one business day.';
      feedback.classList.add('success');
    } catch (error) {
      feedback.textContent = 'Something went wrong. Please email us at ' + LUNA_CONFIG.email + '.';
      feedback.classList.add('error');
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Let’s talk about your AI Assistant';
    }
  });
})();
