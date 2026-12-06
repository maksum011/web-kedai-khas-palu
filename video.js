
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
