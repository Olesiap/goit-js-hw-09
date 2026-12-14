const form = document.querySelector('.feedback-form');

const formData = { email: '', message: '' };

if (localStorage.getItem('feedback-form-state')) {
  Object.assign(
    formData,
    JSON.parse(localStorage.getItem('feedback-form-state'))
  );
  form.elements.email.value = formData.email;
  form.elements.message.value = formData.message;
}

form.addEventListener('input', () => {
  const data = new FormData(form);
  formData.email = (data.get('email') ?? '').trim();
  formData.message = (data.get('message') ?? '').trim();
  localStorage.setItem('feedback-form-state', JSON.stringify(formData));
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (formData.email === '' || formData.message === '') {
    alert('Fill please all fields');
    return;
  }

  console.log(formData);
  localStorage.removeItem('feedback-form-state');
  form.reset();
  formData.email = '';
  formData.message = '';
});
