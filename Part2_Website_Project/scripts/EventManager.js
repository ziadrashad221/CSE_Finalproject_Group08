/*
ID & Name:[223104777 & Abdalrahman Salah]
Course: CSE211 Web Programming
Assignment: Course Project
Date: 
Description: EventManager class for managing the display, search, and filtering of events.
             Handles DOM manipulation to add/remove event cards and implements search 
             functionality by category, date, and location
*/
class EventManager {
    constructor() {
        this.events = [];
        this.eventContainer = document.getElementById('events-container');
        this.initializeEvents();
        this.setupEventListeners();
    }

    initializeEvents() {
        const sampleEvents = [
            new Event(1, 'Tech Conference 2026', '2026-03-15', 'Cairo', 150, 'Technology', 'Annual technology conference featuring the latest innovations', 'images/tech-conf.jpg'),
            new Event(2, 'Music Festival', '2026-04-20', 'Alexandria', 200, 'Music', 'Summer music festival with international artists', 'images/music-fest.jpg'),
            new Event(3, 'Art Exhibition', '2026-05-10', 'Hurghada', 50, 'Art', 'Modern art exhibition showcasing local artists', 'images/art-exhibit.jpg'),
            new Event(4, 'Food Fair', '2026-06-05', 'Cairo', 75, 'Food', 'International food fair with diverse cuisines', 'images/food-fair.jpg'),
            new Event(5, 'Sports Tournament', '2026-07-12', 'Sharm El Sheikh', 100, 'Sports', 'Annual sports tournament', 'images/sports.jpg')
        ];

        sampleEvents.forEach(event => this.addEvent(event));
    }

    addEvent(event) {
        this.events.push(event);
        this.displayEvents(this.events);
    }

    displayEvents(eventsToShow) {
        if (!this.eventContainer) return;

        this.eventContainer.innerHTML = '';

        if (eventsToShow.length === 0) {
            this.eventContainer.innerHTML = '<p class="no-events">No events found matching your criteria.</p>';
            return;
        }

        eventsToShow.forEach(event => {
            const card = this.createEventCard(event);
            this.eventContainer.appendChild(card);
        });
    }

    createEventCard(event) {
        const card = document.createElement('div');
        card.className = 'event-card';
        card.setAttribute('data-category', event.category);
        card.setAttribute('data-id', event.id);

        card.innerHTML = `
            <div class="event-image">
                <img src="${event.image}" alt="${event.name}" onerror="this.src='images/placeholder.jpg'">
                <span class="event-category">${event.category}</span>
            </div>
            <div class="event-content">
                <h3 class="event-title">${event.name}</h3>
                <p class="event-date">
                    <i class="icon-calendar"></i>
                    ${event.getFormattedDate()}
                </p>
                <p class="event-location">
                    <i class="icon-location"></i>
                    ${event.location}
                </p>
                <p class="event-description">${event.description}</p>
                <div class="event-footer">
                    <span class="event-price">$${event.cost}</span>
                    <button class="btn-register" onclick="eventManager.registerForEvent(${event.id})">
                        Register Now
                    </button>
                </div>
            </div>
        `;

        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });

        return card;
    }

    setupEventListeners() {
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchEvents(e.target.value);
            });
        }

        const categoryFilter = document.getElementById('category-filter');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', (e) => {
                this.filterByCategory(e.target.value);
            });
        }

        const dateFilter = document.getElementById('date-filter');
        if (dateFilter) {
            dateFilter.addEventListener('change', (e) => {
                this.filterByDate(e.target.value);
            });
        }

        const locationFilter = document.getElementById('location-filter');
        if (locationFilter) {
            locationFilter.addEventListener('change', (e) => {
                this.filterByLocation(e.target.value);
            });
        }
    }

    searchEvents(searchTerm) {
        const term = searchTerm.toLowerCase().trim();
        const filtered = this.events.filter(event => 
            event.name.toLowerCase().includes(term) ||
            event.location.toLowerCase().includes(term) ||
            event.description.toLowerCase().includes(term)
        );
        this.displayEvents(filtered);
    }

    filterByCategory(category) {
        if (category === 'all' || category === '') {
            this.displayEvents(this.events);
        } else {
            const filtered = this.events.filter(event => 
                event.category.toLowerCase() === category.toLowerCase()
            );
            this.displayEvents(filtered);
        }
    }

    filterByDate(dateRange) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        let filtered = this.events;

        switch(dateRange) {
            case 'today':
                filtered = this.events.filter(event => {
                    const eventDate = new Date(event.date);
                    eventDate.setHours(0, 0, 0, 0);
                    return eventDate.getTime() === today.getTime();
                });
                break;
            case 'week':
                const nextWeek = new Date(today);
                nextWeek.setDate(today.getDate() + 7);
                filtered = this.events.filter(event => {
                    const eventDate = new Date(event.date);
                    return eventDate >= today && eventDate <= nextWeek;
                });
                break;
            case 'month':
                const nextMonth = new Date(today);
                nextMonth.setMonth(today.getMonth() + 1);
                filtered = this.events.filter(event => {
                    const eventDate = new Date(event.date);
                    return eventDate >= today && eventDate <= nextMonth;
                });
                break;
            default:
                filtered = this.events;
        }

        this.displayEvents(filtered);
    }

    filterByLocation(location) {
        if (location === 'all' || location === '') {
            this.displayEvents(this.events);
        } else {
            const filtered = this.events.filter(event => 
                event.location.toLowerCase() === location.toLowerCase()
            );
            this.displayEvents(filtered);
        }
    }

    registerForEvent(eventId) {
        const event = this.events.find(e => e.id === eventId);
        if (event) {
            sessionStorage.setItem('selectedEvent', JSON.stringify(event));
            window.location.href = 'registration.html';
        }
    }

    getEventById(id) {
        return this.events.find(event => event.id === parseInt(id));
    }
}