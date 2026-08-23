/* ================================
   LokeGo Main JavaScript
================================ */


/* ================================
   LOGIN STATE
================================ */

function updateAuthArea() {

    const authArea = document.getElementById("authArea");

    if (!authArea) return;

    const loggedIn =
        localStorage.getItem("lokeGoLoggedIn");

    if (loggedIn === "true") {

        const userName =
            localStorage.getItem("lokeGoUserName") || "Traveler";

        authArea.innerHTML = `
            <span style="color:white;font-weight:600;margin-right:12px;">
                Hi, ${userName}
            </span>

            <button class="login-btn" onclick="logoutUser()">
                Logout
            </button>
        `;

    } else {

        authArea.innerHTML = `
            <a href="login.html" class="login-btn">
                Login
            </a>
        `;
    }
}


function logoutUser() {

    localStorage.removeItem("lokeGoLoggedIn");
    localStorage.removeItem("lokeGoUserName");

    window.location.reload();
}


updateAuthArea();


/* ================================
   HOME SEARCH
================================ */

const searchForm =
    document.getElementById("searchForm");


if (searchForm) {

    searchForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const from =
                document.getElementById("from").value.trim();

            const to =
                document.getElementById("to").value.trim();

            const date =
                document.getElementById("travelDate").value;

            const travelers =
                document.getElementById("travelers").value;


            /* Check required fields */

            if (from === "" || to === "" || date === "") {

                alert("Please enter From, To and Travel Date.");

                return;
            }


            /* Prevent same city */

            if (from.toLowerCase() === to.toLowerCase()) {

                alert("From and To destinations cannot be the same.");

                return;
            }


            /* Save search */

            localStorage.setItem(
                "lokeGoSearch",
                JSON.stringify({
                    from,
                    to,
                    date,
                    travelers
                })
            );


            /* Open search results */

            window.location.href =
                "search-results.html";
        }
    );
}


/* ================================
   POPULAR INDIAN DESTINATIONS
================================ */

const popularIndianCities = [

    "Hyderabad",
    "Bengaluru",
    "Chennai",
    "Mumbai",
    "Delhi",
    "Kolkata",
    "Pune",
    "Ahmedabad",
    "Jaipur",
    "Agra",
    "Goa",
    "Kochi",
    "Munnar",
    "Ooty",
    "Mysuru",
    "Tirupati",
    "Visakhapatnam",
    "Vijayawada",
    "Amritsar",
    "Chandigarh",
    "Manali",
    "Shimla",
    "Srinagar",
    "Leh",
    "Udaipur",
    "Jaisalmer",
    "Darjeeling",
    "Gangtok",
    "Bhubaneswar",
    "Varanasi",
    "Rishikesh",
    "Dehradun",
    "Lucknow",
    "Bhopal",
    "Indore",
    "Nagpur",
    "Surat",
    "Nashik",
    "Coimbatore",
    "Madurai",
    "Pondicherry",
    "Kanyakumari"
];


/* ================================
   AVAILABLE TRIPS
================================ */

const tripList =
    document.getElementById("tripList");


if (tripList) {

    const search =
        JSON.parse(
            localStorage.getItem("lokeGoSearch")
        );


    if (!search) {

        tripList.innerHTML = `

            <div class="detail-card">

                <h2>No search found</h2>

                <p>
                    Please search for a trip from the Home page.
                </p>

                <br>

                <a href="index.html#search"
                   class="primary-btn">
                    Search Trip
                </a>

            </div>
        `;

    } else {


        /* Search summary */

        document.getElementById("searchSummary").innerHTML =

            `<strong>${search.from}</strong> → 
             <strong>${search.to}</strong>
             &nbsp; | &nbsp;
             ${search.date}
             &nbsp; | &nbsp;
             ${search.travelers} Traveler(s)`;


        /* Destination */

        const destination =
            search.to.trim();


        /*
           Create trips according to destination
        */

        const trips = [

            {
                id: "explorer",
                name: `${destination} Explorer`,
                description:
                    `Explore the best attractions, culture and experiences of ${destination}.`,
                duration: "4 Days / 3 Nights",
                price: 8999
            },

            {
                id: "premium",
                name: `${destination} Premium`,
                description:
                    `Enjoy premium accommodation, sightseeing and memorable experiences in ${destination}.`,
                duration: "5 Days / 4 Nights",
                price: 10999
            },

            {
                id: "adventure",
                name: `${destination} Adventure`,
                description:
                    `Experience exciting activities, sightseeing and adventure around ${destination}.`,
                duration: "5 Days / 4 Nights",
                price: 12499
            }

        ];


        /*
           Display trips
        */

        tripList.innerHTML =

            trips.map(trip => `

                <div class="trip-option">

                    <div>

                        <h3>${trip.name}</h3>

                        <p>
                            ${trip.description}
                        </p>

                        <p>
                            🕒 ${trip.duration}
                        </p>

                    </div>


                    <div>

                        <div class="trip-price">
                            ₹${trip.price.toLocaleString("en-IN")}
                        </div>


                        <button
                            class="primary-btn"
                            onclick="selectTrip('${trip.id}')">

                            Select Trip

                        </button>

                    </div>

                </div>

            `).join("");
    }
}


/* ================================
   SELECT TRIP
================================ */

function selectTrip(tripId) {

    const search =
        JSON.parse(
            localStorage.getItem("lokeGoSearch")
        );


    if (!search) {

        alert("Please search for a trip first.");

        window.location.href =
            "index.html#search";

        return;
    }


    const destination =
        search.to.trim();


    /*
       Trips are created according
       to selected destination
    */

    const trips = {

        "explorer": {

            name:
                `${destination} Explorer`,

            description:
                `Explore the best attractions, culture and experiences of ${destination}.`,

            duration:
                "4 Days / 3 Nights",

            price:
                8999
        },


        "premium": {

            name:
                `${destination} Premium`,

            description:
                `Enjoy premium accommodation, sightseeing and memorable experiences in ${destination}.`,

            duration:
                "5 Days / 4 Nights",

            price:
                10999
        },


        "adventure": {

            name:
                `${destination} Adventure`,

            description:
                `Experience exciting activities, sightseeing and adventure around ${destination}.`,

            duration:
                "5 Days / 4 Nights",

            price:
                12499
        }

    };


    const selectedTrip =
        trips[tripId];


    if (!selectedTrip) {

        alert("Trip could not be selected.");

        return;
    }


    /*
       Save selected trip
    */

    localStorage.setItem(
        "lokeGoTrip",
        JSON.stringify(selectedTrip)
    );


    /*
       Open trip details
    */

    window.location.href =
        "trip-details.html";
}


/* ================================
   TRIP DETAILS
================================ */

const tripDetails =
    document.getElementById("tripDetails");


if (tripDetails) {

    const trip =
        JSON.parse(
            localStorage.getItem("lokeGoTrip")
        );


    if (!trip) {

        tripDetails.innerHTML = `

            <h2>No Trip Selected</h2>

            <a href="search-results.html"
               class="primary-btn">

               Back to Results

            </a>
        `;

    } else {

        tripDetails.innerHTML = `

            <h2>${trip.name}</h2>

            <p>
                ${trip.description}
            </p>


            <div class="detail-list">

                <div>

                    <strong>
                        Duration:
                    </strong>

                    ${trip.duration}

                </div>


                <div>

                    <strong>
                        Starting Price:
                    </strong>

                    ₹${trip.price.toLocaleString("en-IN")}

                </div>


                <div>

                    <strong>
                        Includes:
                    </strong>

                    Accommodation, sightseeing and travel assistance

                </div>


                <div>

                    <strong>
                        Activities:
                    </strong>

                    Local sightseeing, adventure and leisure activities

                </div>

            </div>


            <a href="traveler-details.html"
               class="primary-btn">

                Continue

            </a>

        `;
    }
}


/* ================================
   TRAVELER DETAILS
================================ */

const travelerForm =
    document.getElementById("travelerForm");


if (travelerForm) {

    const search =
        JSON.parse(
            localStorage.getItem("lokeGoSearch")
        );


    if (search) {

        const count =
            document.getElementById("travelerCount");


        if (count) {

            count.value =
                search.travelers;

        }
    }


    travelerForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const traveler = {

                name:
                    document.getElementById(
                        "travelerName"
                    ).value,

                email:
                    document.getElementById(
                        "travelerEmail"
                    ).value,

                phone:
                    document.getElementById(
                        "travelerPhone"
                    ).value,

                travelers:
                    document.getElementById(
                        "travelerCount"
                    ).value,

                requirements:
                    document.getElementById(
                        "requirements"
                    ).value

            };


            localStorage.setItem(
                "lokeGoTraveler",
                JSON.stringify(traveler)
            );


            window.location.href =
                "review.html";

        }
    );
}


/* ================================
   REVIEW
================================ */

const reviewContent =
    document.getElementById("reviewContent");


if (reviewContent) {

    const search =
        JSON.parse(
            localStorage.getItem("lokeGoSearch")
        );


    const trip =
        JSON.parse(
            localStorage.getItem("lokeGoTrip")
        );


    const traveler =
        JSON.parse(
            localStorage.getItem("lokeGoTraveler")
        );


    if (!search || !trip || !traveler) {

        reviewContent.innerHTML = `

            <h2>
                Booking information missing.
            </h2>

            <a href="index.html"
               class="primary-btn">

               Start Again

            </a>

        `;

    } else {


        const count =
            Number(traveler.travelers);


        const base =
            trip.price * count;


        const service =
            Math.round(base * 0.05);


        const taxes =
            Math.round(base * 0.05);


        const total =
            base + service + taxes;


        const booking = {

            from:
                search.from,

            to:
                search.to,

            date:
                search.date,

            travelers:
                count,


            trip:
                trip.name,

            duration:
                trip.duration,

            tripPrice:
                trip.price,


            name:
                traveler.name,

            email:
                traveler.email,

            phone:
                traveler.phone,

            requirements:
                traveler.requirements,


            base:
                base,

            service:
                service,

            taxes:
                taxes,

            total:
                total

        };


        localStorage.setItem(
            "lokeGoBooking",
            JSON.stringify(booking)
        );


        reviewContent.innerHTML = `

            <h2>
                Review Your Trip
            </h2>


            <div class="review-row">

                <span>
                    Passenger
                </span>

                <strong>
                    ${booking.name}
                </strong>

            </div>


            <div class="review-row">

                <span>
                    Route
                </span>

                <strong>
                    ${booking.from} → ${booking.to}
                </strong>

            </div>


            <div class="review-row">

                <span>
                    Travel Date
                </span>

                <strong>
                    ${booking.date}
                </strong>

            </div>


            <div class="review-row">

                <span>
                    Trip
                </span>

                <strong>
                    ${booking.trip}
                </strong>

            </div>


            <div class="review-row">

                <span>
                    Travelers
                </span>

                <strong>
                    ${booking.travelers}
                </strong>

            </div>


            <div class="review-row">

                <span>
                    Base Fare
                </span>

                <strong>
                    ₹${booking.base.toLocaleString("en-IN")}
                </strong>

            </div>


            <div class="review-row">

                <span>
                    Service Charge
                </span>

                <strong>
                    ₹${booking.service.toLocaleString("en-IN")}
                </strong>

            </div>


            <div class="review-row">

                <span>
                    Taxes
                </span>

                <strong>
                    ₹${booking.taxes.toLocaleString("en-IN")}
                </strong>

            </div>


            <div class="total-row">

                <span>
                    Total Amount
                </span>

                <span>
                    ₹${booking.total.toLocaleString("en-IN")}
                </span>

            </div>


            <a href="payment.html"
               class="primary-btn">

                Proceed to Payment

            </a>

        `;
    }
}


/* ================================
   PAYMENT
================================ */

const paymentForm =
    document.getElementById("paymentForm");


if (paymentForm) {

    const booking =
        JSON.parse(
            localStorage.getItem("lokeGoBooking")
        );


    if (!booking) {

        window.location.href =
            "index.html";

    } else {

        document.getElementById("paymentAmount")
            .textContent =
            "Total: ₹" +
            booking.total.toLocaleString("en-IN");


        paymentForm.addEventListener(
            "submit",
            function(event) {

                event.preventDefault();


                const selectedPayment =
                    document.querySelector(
                        'input[name="payment"]:checked'
                    );


                if (!selectedPayment) {

                    alert(
                        "Please select a payment method."
                    );

                    return;
                }


                const method =
                    selectedPayment.value;


                booking.paymentMethod =
                    method;


                booking.bookingId =
                    "LG" +
                    Date.now()
                        .toString()
                        .slice(-8);


                localStorage.setItem(
                    "lokeGoBooking",
                    JSON.stringify(booking)
                );


                window.location.href =
                    "booking-confirmation.html";

            }
        );
    }
}


/* ================================
   BOOKING CONFIRMATION
================================ */

const bookingId =
    document.getElementById("bookingId");


if (bookingId) {

    const booking =
        JSON.parse(
            localStorage.getItem("lokeGoBooking")
        );


    if (booking && booking.bookingId) {

        bookingId.textContent =
            booking.bookingId;

    } else {

        bookingId.textContent =
            "Not Available";
    }
}


/* ================================
   TICKET
================================ */

const ticket =
    document.getElementById("ticket");


if (ticket) {

    const booking =
        JSON.parse(
            localStorage.getItem("lokeGoBooking")
        );


    if (booking) {

        document.getElementById("tBookingId")
            .textContent =
            booking.bookingId;


        document.getElementById("tName")
            .textContent =
            booking.name;


        document.getElementById("tEmail")
            .textContent =
            booking.email;


        document.getElementById("tPhone")
            .textContent =
            booking.phone;


        document.getElementById("tFrom")
            .textContent =
            booking.from;


        document.getElementById("tTo")
            .textContent =
            booking.to;


        document.getElementById("tDate")
            .textContent =
            booking.date;


        document.getElementById("tTravelers")
            .textContent =
            booking.travelers;


        document.getElementById("tTrip")
            .textContent =
            booking.trip;


        document.getElementById("tPackage")
            .textContent =
            booking.duration;


        document.getElementById("tTotal")
            .textContent =
            "₹" +
            booking.total.toLocaleString("en-IN");
    }
}


/* ================================
   LOGIN
================================ */

const loginForm =
    document.getElementById("loginForm");


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const email =
                document.getElementById(
                    "loginEmail"
                ).value;


            const name =
                email.split("@")[0];


            localStorage.setItem(
                "lokeGoLoggedIn",
                "true"
            );


            localStorage.setItem(
                "lokeGoUserName",
                name
            );


            window.location.href =
                "index.html";

        }
    );
}


/* ================================
   POPULAR CITY HELPER
================================ */

/*
   This function can be used by the
   search page if you later want to
   display popular city suggestions.
*/

function getPopularIndianCities() {

    return popularIndianCities;

}


/* ================================
   END OF LokeGo JavaScript
================================ */