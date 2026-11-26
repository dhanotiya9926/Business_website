// MOBILE NAVBAR

function toggleMenu() {

    const navbar = document.getElementById("navbar");

    navbar.classList.toggle("active");

}


// EVENTS DATA

const events = [

    {
        id: 1,
        name: "Creative Canvas Social",
        date: "12 December 2026",
        price: 1000,
        description: "Join us for a creative painting experience."
    },

    {
        id: 2,
        name: "Games & Good Conversations",
        date: "20 December 2026",
        price: 1000,
        description: "Meet new people through fun group games."
    },

    {
        id: 3,
        name: "Coffee & Connections",
        date: "27 December 2026",
        price: 1000,
        description: "Enjoy coffee and connect with new people."
    }

];


// DISPLAY EVENTS

const eventContainer =
    document.getElementById("eventContainer");


function displayEvents() {

    eventContainer.innerHTML = "";

    events.forEach(event => {

        const card = document.createElement("div");

        card.className = "event-card";

        card.innerHTML = `

            <div class="event-image">
                ${event.name}
            </div>

            <div class="event-details">

                <h3>${event.name}</h3>

                <p>${event.date}</p>

                <p>${event.description}</p>

                <h3>₹${event.price}</h3>

                <button onclick="bookEvent(${event.id})">
                    Book Now
                </button>

            </div>

        `;

        eventContainer.appendChild(card);

    });

}


// BOOKING FUNCTION

function bookEvent(eventId) {

    const event = events.find(
        item => item.id === eventId
    );

    const name = prompt("Enter your name:");

    if (!name || !name.trim()) {
        alert("Please enter your name.");
        return;
    }

    const email = prompt("Enter your email:");

    if (!email || !email.includes("@")) {
        alert("Please enter a valid email.");
        return;
    }

    const phone = prompt("Enter your phone number:");

    if (!phone || !phone.trim()) {
        alert("Please enter your phone number.");
        return;
    }

    const ticketCode =
        "SC-" + Math.random().toString(36).substring(2, 10).toUpperCase();

    const booking = {

        name: name,
        email: email,
        phone: phone,
        event: event.name,
        price: event.price,
        ticketCode: ticketCode,
        date: new Date().toLocaleString()

    };


    // GET EXISTING BOOKINGS

    let bookings =
        JSON.parse(localStorage.getItem("bookings")) || [];


    // ADD NEW BOOKING

    bookings.push(booking);


    // SAVE BOOKINGS

    localStorage.setItem(
        "bookings",
        JSON.stringify(bookings)
    );


    alert(
        "Booking Successful!\n\n" +
        "Event: " + event.name + "\n" +
        "Price: ₹" + event.price + "\n" +
        "Ticket Code: " + ticketCode
    );

}


// CONTACT FORM

document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const formData = new FormData(this);

    const contact = {

        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message")

    };


    let contacts =
        JSON.parse(localStorage.getItem("contacts")) || [];


    contacts.push(contact);


    localStorage.setItem(
        "contacts",
        JSON.stringify(contacts)
    );


    alert("Thank you! Your message has been submitted.");

    this.reset();

});


// INITIALIZE WEBSITE

displayEvents();

console.log("The Social Club Website Loaded Successfully!");
