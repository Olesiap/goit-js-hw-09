const form = document.querySelector('.feedback-form');

const formState = { email: '', message: '' };

if (localStorage.getItem('feedback-form-state')) {
  Object.assign(
    formState,
    JSON.parse(localStorage.getItem('feedback-form-state'))
  );
  form.elements.email.value = formState.email;
  form.elements.message.value = formState.message;
}

form.addEventListener('input', event => {
  event.preventDefault();
  const data = new FormData(form);
  formState.email = (data.get('email') ?? '').trim();
  formState.message = (data.get('message') ?? '').trim();
  localStorage.setItem('feedback-form-state', JSON.stringify(formState));
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (
    !formState.email ||
    !formState.message ||
    formState.email === '' ||
    formState === ''
  ) {
    alert('Fill please all fields');
    return;
  }

  console.log(formState);
  localStorage.removeItem('feedback-form-state');
  form.reset();
  formState.email = '';
  formState.message = '';
});
