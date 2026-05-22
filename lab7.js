document.addEventListener('DOMContentLoaded', () => {
  const fetchBtn = document.getElementById('fetchBtn');
  const limitInput = document.getElementById('limitInput');
  const list = document.getElementById('apiList');
  if (!fetchBtn) return;

  const TOTAL = 100;
  let page = 1;
  let limit = 10;
  let loaded = 0;

  fetchBtn.addEventListener('click', async () => {
    const val = parseInt(limitInput.value);
    if (!val || val < 1) { alert('Enter a valid number of items!'); return; }

    if (loaded === 0) { limit = val; page = 1; list.innerHTML = ''; }

    if (loaded >= TOTAL) {
      alert('No more products to load!');
      return;
    }

    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/albums?_page=${page}&_limit=${limit}`);
      const data = await res.json();

      data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'api-card';
        card.innerHTML = `<strong>Album #${item.id}</strong>${item.title}`;
        list.appendChild(card);
      });

      loaded += data.length;
      page++;
      fetchBtn.textContent = loaded < TOTAL ? 'Fetch More Products' : 'All Loaded';
      limitInput.disabled = true;
    } catch (err) {
      console.error(err);
      alert('Error loading data.');
    }
  });
});