const allEvents = {
    december: [
        {
            id: 1,
            title: "Новогодний гала-концерт 2026",
            date: "25 декабря 2025",
            time: "19:00",
            category: "classic",
            image: "images/events/classic.jpg",
            description: "Симфонический оркестр исполняет новогоднюю программу",
            venue: "Большой зал филармонии",
            price: "1200 - 3500 руб.",
            duration: "2 часа 30 минут",
            ageRestriction: "6+"
        },
        {
            id: 2,
            title: "Рождественские народные гуляния",
            date: "3 января 2026",
            time: "18:30",
            category: "folk",
            image: "images/events/folk.jpg",
            description: "Традиционные рождественские песни и танцы народов России",
            venue: "Малый зал филармонии",
            price: "900 - 2000 руб.",
            duration: "2 часа",
            ageRestriction: "0+"
        },
        {
            id: 3,
            title: "Новогодний джазовый вечер",
            date: "7 января 2026",
            time: "20:00",
            category: "jazz",
            image: "images/events/jazz.jpg",
            description: "Праздничная джазовая программа с участием приглашенных музыкантов",
            venue: "Летняя площадка (крытый павильон)",
            price: "1500 - 4000 руб.",
            duration: "3 часа",
            ageRestriction: "12+"
        }
    ],
    january: [
        {
            id: 4,
            title: "Рождественская сказка для детей",
            date: "10 января 2026",
            time: "12:00",
            category: "children",
            image: "images/events/children.jpg",
            description: "Интерактивный музыкальный спектакль по мотивам русских сказок",
            venue: "Детский зал",
            price: "600 - 1200 руб.",
            duration: "1 час 15 минут",
            ageRestriction: "3+"
        },
        {
            id: 5,
            title: "Вечер оперных арий",
            date: "18 января 2026",
            time: "19:00",
            category: "classic",
            image: "images/events/opera.jpg",
            description: "Сольный концерт оперных певцов",
            venue: "Большой зал филармонии",
            price: "1800 - 4500 руб.",
            duration: "2 часа 45 минут",
            ageRestriction: "12+"
        },
        {
            id: 6,
            title: "Зимний фестиваль камерной музыки",
            date: "25 января 2026",
            time: "18:00",
            category: "classic",
            image: "images/events/chamber.jpeg",
            description: "Открытие зимнего фестиваля камерной музыки",
            venue: "Камерный зал",
            price: "1100 - 2500 руб.",
            duration: "2 часа",
            ageRestriction: "6+"
        }
    ],
    february: [
        {
            id: 7,
            title: "Джаз ко Дню всех влюбленных",
            date: "14 февраля 2026",
            time: "20:00",
            category: "jazz",
            image: "images/events/romance.jpg",
            description: "Романтический джазовый вечер с композициями о любви",
            venue: "Большой зал филармонии",
            price: "1800 - 4000 руб.",
            duration: "2 часа 30 минут",
            ageRestriction: "16+"
        },
        {
            id: 8,
            title: "Вечер русских романсов",
            date: "21 февраля 2026",
            time: "19:00",
            category: "classic",
            image: "images/events/romance.jfif",
            description: "Камерный концерт с исполнением классических русских романсов",
            venue: "Камерный зал",
            price: "1000 - 2200 руб.",
            duration: "2 часа",
            ageRestriction: "6+"
        },
        {
            id: 9,
            title: "Фолк-фестиваль 'Зимние узоры'",
            date: "28 февраля 2026",
            time: "18:30",
            category: "folk",
            image: "images/events/folk-fest.jfif",
            description: "Фестиваль народной музыки с участием коллективов из разных регионов России",
            venue: "Большой зал филармонии",
            price: "800 - 2000 руб.",
            duration: "3 часа",
            ageRestriction: "0+"
        }
    ],
    march: [
        {
            id: 10,
            title: "Весенний концерт симфонического оркестра",
            date: "8 марта 2026",
            time: "17:00",
            category: "classic",
            image: "images/events/spring-classic.jpg",
            description: "Специальный весенний концерт",
            venue: "Большой зал филармонии",
            price: "1500 - 3500 руб.",
            duration: "2 часа 15 минут",
            ageRestriction: "6+"
        },
        {
            id: 11,
            title: "Детский музыкальный фестиваль 'Весенние голоса'",
            date: "15 марта 2026",
            time: "11:00 и 14:00",
            category: "children",
            image: "images/events/children-fest.jpg",
            description: "Ежегодный фестиваль детского творчества",
            venue: "Детский зал",
            price: "500 - 900 руб.",
            duration: "1 час 30 минут",
            ageRestriction: "0+"
        },
        {
            id: 12,
            title: "Закрытие зимнего сезона. Гала-концерт",
            date: "29 марта 2026",
            time: "19:30",
            category: "classic",
            image: "images/events/gala.jpg",
            description: "Торжественное закрытие зимнего концертного сезона",
            venue: "Большой зал филармонии",
            price: "2500 - 6000 руб.",
            duration: "3 часа",
            ageRestriction: "12+"
        }
    ]
};

function formatDateShort(dateStr) {
    const months = {
        'декабря': 'дек', 'января': 'янв', 'февраля': 'фев',
        'марта': 'мар', 'апреля': 'апр', 'мая': 'мая',
        'июня': 'июн', 'июля': 'июл', 'августа': 'авг',
        'сентября': 'сен', 'октября': 'окт', 'ноября': 'ноя'
    };
    
    const parts = dateStr.split(' ');
    const day = parts[0];
    const month = months[parts[1]] || parts[1];
    return `${day} ${month}`;
}

function renderEvents(month, events) {
    const container = document.querySelector(`.events-list[data-month="${month}"]`);
    if (!container) return;
    
    let eventsHTML = '';
    
    events.forEach(event => {
        const categoryText = {
            'classic': 'Классика',
            'folk': 'Фолк',
            'jazz': 'Джаз',
            'children': 'Детские'
        }[event.category] || event.category;
        
        eventsHTML += `
            <div class="col">
                <div class="card event-card h-100" data-category="${event.category}">
                    <div class="position-relative">
                        <img src="${event.image}" class="card-img-top" alt="${event.title}" loading="lazy">
                        <span class="badge bg-primary position-absolute top-0 start-0 m-3">${formatDateShort(event.date)}</span>
                    </div>
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <h5 class="card-title mb-0">${event.title}</h5>
                            <span class="badge bg-secondary">${categoryText}</span>
                        </div>
                        <p class="card-text text-muted mb-2"><i class="bi bi-clock me-1"></i> ${event.time}</p>
                        <p class="card-text">${event.description.substring(0, 100)}...</p>
                        <p class="card-text fw-bold text-primary">${event.price}</p>
                    </div>
                    <div class="card-footer bg-white border-top-0">
                        <div class="d-grid gap-2 d-md-flex justify-content-md-between">
                            <button class="btn btn-sm btn-outline-primary event-details-btn" data-event-id="${event.id}" data-event-month="${month}">Подробнее</button>
                            <button class="btn btn-sm btn-primary buy-ticket-btn" data-event-id="${event.id}">Купить билет</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = eventsHTML;
}

function showEventDetails(eventId, month) {
    const event = allEvents[month].find(e => e.id == eventId);
    if (!event) return;
    
    const modalBody = document.querySelector('#ticketModal .modal-body');
    modalBody.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <img src="${event.image}" class="img-fluid rounded" alt="${event.title}" loading="lazy">
            </div>
            <div class="col-md-6">
                <h4>${event.title}</h4>
                <p><strong>Дата:</strong> ${event.date}</p>
                <p><strong>Время:</strong> ${event.time}</p>
                <p><strong>Место:</strong> ${event.venue}</p>
                <p><strong>Продолжительность:</strong> ${event.duration}</p>
                <p><strong>Возрастное ограничение:</strong> ${event.ageRestriction}</p>
                <p><strong>Цена:</strong> ${event.price}</p>
                <hr>
                <p>${event.description}</p>
                <div class="mt-4">
                    <button class="btn btn-primary btn-lg w-100" onclick="buyTicket(${event.id})">
                        <i class="bi bi-ticket-perforated me-2"></i>Купить билет
                    </button>
                </div>
            </div>
        </div>
    `;
    
    const modal = new bootstrap.Modal(document.getElementById('ticketModal'));
    modal.show();
}

function buyTicket(eventId) {
    alert(`Билет на мероприятие #${eventId} добавлен в корзину!\nПеренаправление на страницу оплаты...`);
}

function filterEvents(category) {
    const eventCards = document.querySelectorAll('.event-card');
    const filterButtons = document.querySelectorAll('.filter-buttons button');
    
    filterButtons.forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.filter-buttons button[data-filter="${category}"]`);
    if (activeBtn) activeBtn.classList.add('active');
    
    eventCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.closest('.col').style.display = 'block';
        } else {
            card.closest('.col').style.display = 'none';
        }
    });
}

function searchEvents(searchTerm) {
    const eventCards = document.querySelectorAll('.event-card');
    const term = searchTerm.toLowerCase();
    
    eventCards.forEach(card => {
        const title = card.querySelector('.card-title').textContent.toLowerCase();
        const description = card.querySelector('.card-text').textContent.toLowerCase();
        
        if (!searchTerm || title.includes(term) || description.includes(term)) {
            card.closest('.col').style.display = 'block';
        } else {
            card.closest('.col').style.display = 'none';
        }
    });
}

function filterByMonth(monthValue) {
    const monthSections = document.querySelectorAll('.month-section');
    const monthMap = {
        'december': 'декабрь',
        'january': 'январь',
        'february': 'февраль',
        'march': 'март'
    };
    
    monthSections.forEach(section => {
        const monthText = section.querySelector('h2').textContent.toLowerCase();
        
        if (monthValue === 'all' || monthText.includes(monthMap[monthValue] || monthValue)) {
            section.style.display = 'block';
            section.querySelectorAll('.col').forEach(col => col.style.display = 'block');
        } else {
            section.style.display = 'none';
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    Object.keys(allEvents).forEach(month => {
        renderEvents(month, allEvents[month]);
    });
    
    const filterButtonsContainer = document.querySelector('.filter-buttons');
    if (filterButtonsContainer) {
        filterButtonsContainer.addEventListener('click', function(e) {
            if (e.target.tagName === 'BUTTON' && e.target.hasAttribute('data-filter')) {
                filterEvents(e.target.getAttribute('data-filter'));
            }
        });
    }
    
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('event-details-btn')) {
            showEventDetails(e.target.dataset.eventId, e.target.dataset.eventMonth);
        }
        
        if (e.target.classList.contains('buy-ticket-btn')) {
            buyTicket(e.target.dataset.eventId);
        }
    });
    
    const searchInput = document.getElementById('searchEvent');
    const searchButton = document.getElementById('searchButton');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            searchEvents(this.value);
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') searchEvents(this.value);
        });
    }
    
    if (searchButton) {
        searchButton.addEventListener('click', function() {
            searchEvents(searchInput.value);
        });
    }
    
    const monthFilter = document.getElementById('monthFilter');
    if (monthFilter) {
        monthFilter.addEventListener('change', function() {
            filterByMonth(this.value);
        });
    }
    
    filterEvents('all');
});