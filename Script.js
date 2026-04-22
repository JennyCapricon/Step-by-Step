async function loadStats() {
  const results = await Promise.allSettled([
    fetch('https://jsonplaceholder.typicode.com/users').then(r => r.json()),
    fetch('https://jsonplaceholder.typicode.com/posts').then(r => r.json()),
    fetch('https://jsonplaceholder.typicode.com/todos').then(r => r.json())
  ]);

  const ids = ['stat-users','stat-posts','stat-todos'];
  const labels = ['Users','Posts','Todos'];

  results.forEach((res, i) => {
    const card = document.getElementById(ids[i]);

    if (res.status === 'fulfilled') {
      card.innerHTML = `
        <p class="text-gray-400">${labels[i]}</p>
        <p class="text-2xl font-bold">${res.value.length}</p>
      `;
    } else {
      card.innerHTML = `<p class="text-red-400">Stats unavailable</p>`;
    }
  });
}

loadStats();
async function searchCountry() {
  const query = document.getElementById('countryInput').value.trim();
  const result = document.getElementById('countryResult');

  if (!query) {
    result.innerHTML = 'Enter a country';
    return;
  }

  result.innerHTML = 'Loading...';

  try {
    const res = await fetch(`https://restcountries.com/v3.1/name/${query}`);

    if (res.status === 404) {
      result.innerHTML = 'Country not found';
      return;
    }

    const data = await res.json();
    const c = data[0];

    const currencyKey = Object.keys(c.currencies)[0];
    const currency = c.currencies[currencyKey].name;

    result.innerHTML = `
      <div>
        <p>${c.flag}</p>
        <p>${c.name.common}</p>
        <p>${c.capital?.[0]}</p>
        <p>${c.population.toLocaleString()}</p>
        <p>${c.region}</p>
        <p>${currency}</p>
      </div>
    `;

  } catch (err) {
    result.innerHTML = 'Error loading country';
  }
}
async function publishPost() {
  const name = pubName.value.trim();
  const title = pubTitle.value.trim();
  const body = pubBody.value.trim();
  const btn = publishBtn;
  const result = publishResult;

  if (!name || !title || !body) {
    result.innerHTML = 'All fields required';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Publishing...';

  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({title, body, userId:1})
    });

    const data = await res.json();

    result.innerHTML = `
      <div>
        <p>Success!</p>
        <p>ID: ${data.id}</p>
      </div>
    `;

  } catch {
    result.innerHTML = 'Error publishing';
  } finally {
    btn.disabled = false;
    btn.textContent = 'Publish';
  }
}