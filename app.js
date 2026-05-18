// Splash Screen

setTimeout(() => {

    document.getElementById("splash").style.display = "none";

    document.getElementById("login").classList.remove("hidden");

}, 2000);


// Login

function login(){

    let name = document.getElementById("username").value.trim();

    let phone = document.getElementById("phone").value.trim();

    if(name === "" || phone === ""){

        alert("Please enter all details");

        return;
    }

    localStorage.setItem("farmerName", name);

    document.getElementById("login").classList.add("hidden");

    document.getElementById("dashboard").classList.remove("hidden");

    document.getElementById("welcome").innerText =
        `Welcome, ${name} 👋`;
}


// GPS Location

function getLocation(){

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition((position)=>{

            const lat = position.coords.latitude;

            const lon = position.coords.longitude;

            localStorage.setItem("lat", lat);

            localStorage.setItem("lon", lon);

            document.getElementById("locationText").innerHTML =
                `📍 ${lat.toFixed(4)}, ${lon.toFixed(4)}`;

        });

    }else{

        alert("GPS not supported");

    }

}


// Waste Calculation

function calculate(type){

    let quantity =
        parseFloat(document.getElementById("quantity").value);

    if(!quantity){

        alert("Enter quantity");

        return;
    }

    let rate = 0;

    let product = "";

    switch(type){

        case "crop":
            rate = 7;
            product = "Organic Compost";
            break;

        case "animal":
            rate = 10;
            product = "Biogas Material";
            break;

        case "leaves":
            rate = 6;
            product = "Natural Fertilizer";
            break;
    }

    let total = quantity * rate;

    document.getElementById("dashboard")
        .classList.add("hidden");

    document.getElementById("result")
        .classList.remove("hidden");

    document.getElementById("resultBox").innerHTML = `

        <h3>${product}</h3>

        <p>📦 Quantity: <b>${quantity} kg</b></p>

        <p>💰 Rate: <b>₹${rate}/kg</b></p>

        <p>🪙 Estimated Income:
        <b>₹${total}</b></p>
    `;
}


// Buyers

const buyers = [

{
    name:"Green Agro Market",
    rating:"4.5",
    distance:"2 km",
    phone:"9000011111"
},

{
    name:"BioFuel Energy",
    rating:"4.3",
    distance:"4 km",
    phone:"9555544444"
},

{
    name:"Organic Fertilizer Plant",
    rating:"4.6",
    distance:"5 km",
    phone:"9888877777"
}

];


function showBuyers(){

    document.getElementById("result")
        .classList.add("hidden");

    document.getElementById("buyers")
        .classList.remove("hidden");

    let container =
        document.getElementById("buyerContainer");

    container.innerHTML = "";

    buyers.forEach((buyer)=>{

        let lat = localStorage.getItem("lat") || "";

        let lon = localStorage.getItem("lon") || "";

        let mapURL =
            `https://www.google.com/maps?q=${lat},${lon}`;

        container.innerHTML += `

        <div class="buyerCard">

            <h3>${buyer.name}</h3>

            <p>⭐ ${buyer.rating}</p>

            <p>📍 ${buyer.distance} away</p>

            <div class="actions">

                <a class="call"
                href="tel:${buyer.phone}">
                Call
                </a>

                <a class="whatsapp"
                href="https://wa.me/91${buyer.phone}">
                WhatsApp
                </a>

                <a class="map"
                href="${mapURL}" target="_blank">
                Track
                </a>

            </div>

            <button onclick="requestPickup('${buyer.name}')">
                🚚 Request Pickup
            </button>

        </div>
        `;
    });
}


// Pickup Request

function requestPickup(name){

    alert(`Pickup request sent to ${name}`);
}


// Back

function goHome(){

    document.getElementById("buyers")
        .classList.add("hidden");

    document.getElementById("result")
        .classList.add("hidden");

    document.getElementById("dashboard")
        .classList.remove("hidden");
}