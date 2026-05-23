// Event data - in a real app, this would come from a database
let events = [
    {
        id: 1,
        title: "Tech Innovation Fair 2024",
        college: "City College",
        date: "March 15, 2024",
        time: "10:00 AM",
        description: "Join us for an exciting tech fair showcasing student projects!"
    },
    {
        id: 2,
        title: "Sports Championship",
        college: "State University",
        date: "March 20, 2024",
        time: "2:00 PM",
        description: "Annual inter-college sports competition. Don't miss it!"
    },
    {
        id: 3,
        title: "Music Fest",
        college: "Arts College",
        date: "March 25, 2024",
        time: "6:00 PM",
        description: "Live performances by student bands and artists!"
    },
    {
        id: 4,
        title: "Coding Bootcamp",
        college: "Tech Institute",
        date: "April 1, 2024",
        time: "9:00 AM",
        description: "Learn programming basics in this intensive workshop!"
    }
];

// Display events on the page
function displayEvents(eventList) {
    const container = document.getElementById('events-container');
    container.innerHTML = ''; // Clear existing events
    
    if (eventList.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666;">No events found!</p>';
        return;
    }
    
    eventList.forEach(event => {
        const eventHTML = `
            <div class="event-card">
                <div class="event-title">${event.title}</div>
                <p class="event-info">📍 ${event.college} | 📅 ${event.date} | 🕖 ${event.time}</p>
                <p>${event.description}</p>
                <button class="btn" onclick="registerForEvent('${event.title}')">Register Now</button>
            </div>
        `;
        container.innerHTML += eventHTML;
    });
}

// Filter events by search term
function filterEvents() {
    const searchTerm = document.getElementById('search').value.toLowerCase();
    
    // Try to get admin events from localStorage
    let adminEvents = [];
    try {
        adminEvents = JSON.parse(localStorage.getItem('adminEvents')) || [];
    } catch (e) {
        adminEvents = [];
    }
    
    // Combine default events with admin events
    let allEvents = [...events, ...adminEvents];
    
    const filtered = allEvents.filter(event => 
        event.title.toLowerCase().includes(searchTerm) || 
        event.college.toLowerCase().includes(searchTerm)
    );
    
    displayEvents(filtered);
}

// Handle registration button click
function registerForEvent(eventTitle) {
    const name = prompt(`Enter your name to register for: ${eventTitle}`);
    if (name) {
        const email = prompt("Enter your email:");
        if (email) {
            alert(`✅ Successfully registered!\n\nName: ${name}\nEmail: ${email}\nEvent: ${eventTitle}`);
        }
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Combine default events with admin events
    let adminEvents = [];
    try {
        adminEvents = JSON.parse(localStorage.getItem('adminEvents')) || [];
    } catch (e) {
        adminEvents = [];
    }
    
    let allEvents = [...events, ...adminEvents];
    displayEvents(allEvents);
});