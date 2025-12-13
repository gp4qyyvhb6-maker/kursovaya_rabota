const events = [
    {
        id: 1,
        title: "Новогодний гала-концерт 2026",
        date: "25.12.2025",
        time: "19:00",
        image: "images/events/classic.jpg",
        description: "Симфонический оркестр исполняет новогоднюю программу",
        price: "от 1200 руб.",
        fullDescription: "Симфонический оркестр исполняет новогоднюю программу. В программе произведения Чайковского, Римского-Корсакова, Штрауса и современных композиторов. Дирижер - заслуженный артист России Игорь Петров.",
        venue: "Большой зал филармонии",
        duration: "2 часа 30 минут",
        ageRestriction: "6+",
        category: "classic"
    },
    {
        id: 2,
        title: "Рождественские народные гуляния",
        date: "03.01.2026",
        time: "18:30",
        image: "images/events/folk.jpg",
        description: "Традиционные рождественские песни и танцы народов России",
        price: "от 900 руб.",
        fullDescription: "Традиционные рождественские песни и танцы народов России. В программе участвуют народные коллективы Чувашии, Татарстана, Мордовии и других регионов Поволжья.",
        venue: "Малый зал филармонии",
        duration: "2 часа",
        ageRestriction: "0+",
        category: "folk"
    },
    {
        id: 3,
        title: "Новогодний джазовый вечер",
        date: "07.01.2026",
        time: "20:00",
        image: "images/events/jazz.jpg",
        description: "Праздничная джазовая программа с участием приглашенных музыкантов",
        price: "от 1500 руб.",
        fullDescription: "Праздничная джазовая программа с участием приглашенных музыкантов из Москвы и Санкт-Петербурга. В программе классический джаз, свинг и современные джазовые композиции.",
        venue: "Летняя площадка (крытый павильон)",
        duration: "3 часа",
        ageRestriction: "12+",
        category: "jazz"
    }
];

function showEventDetails(eventId) {
    console.log('showEventDetails called with id:', eventId);
    
    const event = events.find(e => e.id === eventId);
    if (!event) {
        console.error('Event not found:', eventId);
        return;
    }
    
    const modalBody = document.getElementById('modalBody');
    const modalTitle = document.getElementById('modalTitle');
    
    if (!modalBody || !modalTitle) {
        console.error('Modal elements not found');
        return;
    }
    
    modalTitle.textContent = event.title;
    
    modalBody.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <img src="${event.image}" class="img-fluid rounded mb-3" alt="${event.title}" 
                     onerror="this.src='https://via.placeholder.com/500x300/1C2E3A/FFFFFF?text=Концерт'">
            </div>
            <div class="col-md-6">
                <p><strong>Дата:</strong> ${event.date}</p>
                <p><strong>Время:</strong> ${event.time}</p>
                <p><strong>Место:</strong> ${event.venue}</p>
                <p><strong>Продолжительность:</strong> ${event.duration}</p>
                <p><strong>Возрастное ограничение:</strong> ${event.ageRestriction}</p>
                <p><strong>Цена:</strong> ${event.price}</p>
                <hr>
                <p>${event.fullDescription || event.description}</p>
            </div>
        </div>
    `;
    
    const eventModal = new bootstrap.Modal(document.getElementById('eventModal'));
    eventModal.show();
}

function buyTicket(eventId) {
    console.log('buyTicket called with id:', eventId);
    
    const event = events.find(e => e.id === eventId);
    if (!event) {
        console.error('Event not found for ticket purchase:', eventId);
        return;
    }
    
    alert(`Билет на мероприятие "${event.title}" добавлен в корзину!\nПеренаправление на страницу оплаты...`);
    
    const eventModal = bootstrap.Modal.getInstance(document.getElementById('eventModal'));
    if (eventModal) {
        eventModal.hide();
    }
}

function loadUpcomingEvents() {
    const container = document.getElementById('events-container');
    if (!container) {
        console.error('Events container not found');
        return;
    }
    
    let eventsHTML = '';
    
    events.forEach(event => {
        eventsHTML += `
            <div class="col">
                <div class="card event-card h-100">
                    <img src="${event.image}" class="card-img-top" alt="${event.title}" 
                         onerror="this.src='https://via.placeholder.com/300x200/1C2E3A/FFFFFF?text=Концерт'">
                    <div class="card-body">
                        <span class="badge bg-primary mb-2">${event.date}</span>
                        <h5 class="card-title">${event.title}</h5>
                        <p class="card-text">${event.description}</p>
                        <p class="card-text"><i class="bi bi-clock me-1"></i> ${event.time}</p>
                        <p class="card-text fw-bold text-primary">${event.price}</p>
                    </div>
                    <div class="card-footer bg-white border-top-0">
                        <div class="d-grid gap-2 d-md-flex justify-content-md-between">
                            <button class="btn btn-sm btn-outline-primary event-details-btn" data-event-id="${event.id}">Подробнее</button>
                            <button class="btn btn-sm btn-primary buy-ticket-btn" data-event-id="${event.id}">Купить билет</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = eventsHTML;
    console.log('Events loaded:', events.length);
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing...');
    
    loadUpcomingEvents();
    
    document.addEventListener('click', function(e) {
        if (e.target && e.target.classList.contains('event-details-btn')) {
            const eventId = parseInt(e.target.getAttribute('data-event-id'));
            console.log('Details button clicked, id:', eventId);
            e.preventDefault();
            showEventDetails(eventId);
        }
        
        if (e.target && e.target.classList.contains('buy-ticket-btn')) {
            const eventId = parseInt(e.target.getAttribute('data-event-id'));
            console.log('Buy ticket button clicked, id:', eventId);
            e.preventDefault();
            buyTicket(eventId);
        }
    });
    
    const modalBuyBtn = document.getElementById('modalBuyTicketBtn');
    if (modalBuyBtn) {
        modalBuyBtn.addEventListener('click', function() {
            console.log('Modal buy button clicked');
            const modalTitle = document.getElementById('modalTitle');
            if (modalTitle) {
                const eventTitle = modalTitle.textContent;
                const event = events.find(e => e.title === eventTitle);
                if (event) {
                    buyTicket(event.id);
                } else {
                    buyTicket(1);
                }
            }
        });
    }
    
    const navbarToggler = document.querySelector('.navbar-toggler');
    if (navbarToggler) {
        navbarToggler.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    }
    
    setTimeout(() => {
        const loadedEvents = document.querySelectorAll('.event-card').length;
        console.log('Events cards in DOM:', loadedEvents);
        
        const buttons = document.querySelectorAll('.event-details-btn, .buy-ticket-btn');
        console.log('Buttons in DOM:', buttons.length);
    }, 100);
});