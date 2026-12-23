
document.addEventListener("DOMContentLoaded", () => {

    // Ambil semua video pada halaman
    const videos = document.querySelectorAll("video");

    // Hentikan video lain ketika salah satu video diputar
    videos.forEach(video => {
        video.addEventListener("play", () => {
            videos.forEach(otherVideo => {
                if (otherVideo !== video) {
                    otherVideo.pause();
                }
            });
        });
    });

    // Scroll halus ke video utama
    const videoButton = document.querySelector(".video-hero-button");

    if (videoButton) {
        videoButton.addEventListener("click", event => {
            event.preventDefault();

            document.getElementById("video-utama").scrollIntoView({
                behavior: "smooth"
            });
        });
    }

});
// AUTO PLAY DAN PAUSE VIDEO UTAMA SAAT SCROLL

document.addEventListener("DOMContentLoaded", function () {

    const mainVideo = document.getElementById("mainFeaturedVideo");

    if (!mainVideo) return;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                mainVideo.play().catch(error => {
                    console.log("Autoplay gagal:", error);
                });
            } else {
                mainVideo.pause();
            }

        });

    }, {
        threshold: 0.5
    });

    observer.observe(mainVideo);

});