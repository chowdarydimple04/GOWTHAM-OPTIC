
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});

// SHOP DETAILS
// Replace these values with the shop's confirmed details.
const shop = {
    phone: "", 
    whatsapp: "",
    location: "Gowtham Opticals, Ashok Nagar, Anantapur, Andhra Pradesh, India"
};

// Google Maps directions
const mapLink = document.getElementById("mapLink");
const mapFrame = document.getElementById("mapFrame");

const mapSearch = encodeURIComponent(shop.location);

mapLink.href =
    `https://www.google.com/maps/search/?api=1&query=${mapSearch}`;

mapFrame.src =
    `https://www.google.com/maps?q=${mapSearch}&output=embed`;

// Phone link
const phoneLink = document.getElementById("phoneLink");

if (shop.phone) {
    phoneLink.href = `tel:${shop.phone}`;
    phoneLink.textContent = shop.phone;
} else {
    phoneLink.textContent = "Add confirmed phone number";
    phoneLink.removeAttribute("href");
}

// WhatsApp link
const whatsappLink = document.getElementById("whatsappLink");

if (shop.whatsapp) {
    const message = encodeURIComponent(
        "Hello Gowtham Opticals! I would like to know about your eyewear collections."
    );

    whatsappLink.href =
        `https://wa.me/${shop.whatsapp}?text=${message}`;
} else {
    whatsappLink.href = "#contact";
    whatsappLink.textContent = "WhatsApp number coming soon";
}

// Current year
document.getElementById("year").textContent =
    new Date().getFullYear();
