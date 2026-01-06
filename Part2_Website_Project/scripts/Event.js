/*
ID & Name:[223104777 & Abdalrahman Salah]
Course: CSE211 Web Programming
Assignment: Course Project
Date: 
Description: Event class definition for creating and managing event objects with properties 
             like name, date, location, cost, and methods for date formatting and cost calculation
*/
class Event {
    constructor(id, name, date, location, cost, category, description, image) {
        this.id = id;
        this.name = name;
        this.date = date;
        this.location = location;
        this.cost = cost;
        this.category = category;
        this.description = description;
        this.image = image;
    }

    getFormattedDate() {
        const eventDate = new Date(this.date);
        return eventDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    calculateTotalCost(tickets, accommodation = 0, travel = 0) {
        return (this.cost * tickets) + accommodation + travel;
    }

    onRegistration(callback) {
        this.registrationCallback = callback;
    }

    register(userData) {
        if (this.registrationCallback) {
            this.registrationCallback(this, userData);
        }
    }
}