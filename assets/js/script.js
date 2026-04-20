document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Form gönderimi örnek olarak hazırlanmıştır. İstersen daha sonra PHP, Node.js veya ASP.NET ile çalışan hale getirebilirsin.');
      form.reset();
    });
  }
});
