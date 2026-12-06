
document.addEventListener("DOMContentLoaded", () => {

    // Scroll halus menuju peta
    const locationButton = document.querySelector(".location-hero-button");

    if (locationButton) {
        locationButton.addEventListener("click", event => {
            event.preventDefault();

            document.getElementById("peta-lokasi").scrollIntoView({
                behavior: "smooth"
            });
        });
    }

});
