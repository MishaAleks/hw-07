document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const KEY = 'mansoury_submissions';
  const getSubmissions = () => JSON.parse(localStorage.getItem(KEY) || '[]');

  function renderSubmissions() {
    const list = document.getElementById('form-submissions');
    const data = getSubmissions();
    if (!data.length) { list.innerHTML = ''; return; }
    list.innerHTML = '<h4 style="margin-bottom:12px;font-size:15px;">Previous submissions:</h4>' +
      data.map(d => `<div class="api-card" style="margin-bottom:8px;">
        <strong>${d.name}</strong>${d.email} — ${d.message}
      </div>`).join('');
  }

  renderSubmissions();

  form.addEventListener('submit', e => {
    e.preventDefault();
    const els = form.elements;
    const name = els['name'].value.trim();
    const email = els['email'].value.trim();
    const message = els['message'].value.trim();

    if (!name || !email || !message) {
      alert('Please fill in all fields!');
      return;
    }

    const entry = { name, email, message };
    const submissions = getSubmissions();
    submissions.push(entry);
    localStorage.setItem(KEY, JSON.stringify(submissions));
    console.log('All submissions:', submissions);

    form.reset();
    renderSubmissions();
  });
});