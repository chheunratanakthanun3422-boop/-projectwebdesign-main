const ITEMS = [
    { emoji: '🔌', name: 'Black USB-C Charger', category: 'charger', type: 'Found', location: 'Library, 3nd Floor', date: 'Dec 18' },
    { emoji: '🪪', name: 'Student ID Card', category: 'idcard', type: 'Lost', location: 'carteen', date: 'Dec 19' },
    { emoji: '🥤', name: 'Blue Water Bottle', category: 'waterbottle', type: 'Found', location: 'innovation hall', date: 'Dec 17' },
    { emoji: '🎧', name: 'White AirPods', category: 'headphone', type: 'Lost', location: 'Room A204', date: 'Dec 19' },
    { emoji: '📦', name: 'Grey Laptop Sleeve', category: 'other', type: 'Found', location: 'A008', date: 'Dec 16' },
    { emoji: '🔌', name: 'MacBook Charger', category: 'charger', type: 'Lost', location: 'F308', date: 'Dec 20' },
    { emoji: '🥤', name: 'Clear Water Bottle', category: 'waterbottle', type: 'Found', location: 'Bathroom', date: 'Dec 15' },
];

const grid = document.getElementById('items-grid');
const emptyState = document.getElementById('empty-state');
const searchInput = document.getElementById('search-input');
const searchForm = document.getElementById('search-form');
const categoryButtons = document.querySelectorAll('.category-card');

let activeCategory = 'all';

function renderItems() {
    const query = searchInput.value.trim().toLowerCase();

    const visible = ITEMS.filter((item) => {
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        const haystack = `${item.name} ${item.category} ${item.type} ${item.location}`.toLowerCase();
        return matchesCategory && haystack.includes(query);
    });

    grid.innerHTML = visible.map((item) => `
        <article class="item-card">
            <span class="badge ${item.type === 'Lost' ? 'badge-lost' : 'badge-found'}">${item.type}</span>
            <span class="item-emoji">${item.emoji}</span>
            <h3 class="item-name">${item.name}</h3>
            <p class="item-meta">📍 ${item.location}</p>
            <p class="item-meta">📅 ${item.date}</p>
        </article>
    `).join('');

    emptyState.hidden = visible.length > 0;
}

categoryButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const category = button.dataset.category;
        if (activeCategory === category) {
            activeCategory = 'all';
            button.classList.remove('active');
        } else {
            activeCategory = category;
            categoryButtons.forEach((b) => b.classList.remove('active'));
            button.classList.add('active');
        }
        renderItems();
    });
});

searchInput.addEventListener('input', renderItems);

searchForm.addEventListener('submit', (event) => event.preventDefault());

document.getElementById('items-count').textContent = ITEMS.length;

renderItems();
