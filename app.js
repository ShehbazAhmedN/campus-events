const events = [
    {
        title: "JavaScript Workshop",
        date: "15.01.2027",
        location: "OsloMet P35",
        availableSeats: 30
    },

    {
        title: "Python Workshop",
        date: "22.01.2027",
        location: "OsloMet P32",
        availableSeats: 20
    },

    {
        title: "Tech Meetup",
        date: "05.02.2027",
        location: "OsloMet P35",
        availableSeats: 50
    }
];



const eventsContainer = document.querySelector("#events");

for(const campusEvent of events){
    const eventTitle = document.createElement("h2");
    eventTitle.textContent = campusEvent.title;

    const eventDate = document.createElement("p");
    eventDate.textContent = campusEvent.date;

    const eventLocation = document.createElement("p");
    eventLocation.textContent = campusEvent.location;

    const eventAvailableSeats = document.createElement("p");
    eventAvailableSeats.textContent = campusEvent.availableSeats +" ledige plasser"; 

    const eventCard = document.createElement("div");
    eventCard.classList.add("event-card");

    eventCard.appendChild(eventTitle);
    eventCard.appendChild(eventDate);
    eventCard.appendChild(eventLocation);
    eventCard.appendChild(eventAvailableSeats);

    eventsContainer.appendChild(eventCard);    
}