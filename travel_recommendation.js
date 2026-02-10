const btnSearch = document.getElementById('btnSearch');
const btnClear = document.getElementById('btnClear');
const searchInput = document.getElementById('searchInput');
const resultsContainer = document.getElementById('resultsContainer');

function searchDestinations() {
    const query = searchInput.value.toLowerCase();
    resultsContainer.innerHTML = ''; // Limpiar antes de mostrar

    // Tarea 6: Fetch API
    fetch('travel_recommendation_api.json')
        .then(response => response.json())
        .then(data => {
            let matches = [];

            // Tarea 7: Lógica de palabras clave
            if (query.includes('beach') || query.includes('playa')) {
                matches = data.beaches;
            } else if (query.includes('temple') || query.includes('templo')) {
                matches = data.temples;
            } else if (query.includes('country') || query.includes('país')) {
                // Para países, traemos las ciudades de los países en el JSON
                data.countries.forEach(country => {
                    matches = matches.concat(country.cities);
                });
            }

            // Tarea 8: Mostrar recomendaciones
            if (matches.length > 0) {
                renderResults(matches);
            } else {
                resultsContainer.innerHTML = '<p>No results found. Try "beach", "temple" or "country".</p>';
            }
        })
        .catch(error => console.error('Error fetching data:', error));
}

function renderResults(items) {
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'result-card';
        card.innerHTML = `
            <img src="${item.imageUrl}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
        `;
        resultsContainer.appendChild(card);
    });
}

// Tarea 9: Botón de limpiar (Reset)
btnClear.addEventListener('click', () => {
    searchInput.value = '';
    resultsContainer.innerHTML = '';
});

btnSearch.addEventListener('click', searchDestinations);