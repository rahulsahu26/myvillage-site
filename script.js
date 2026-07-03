// Welcome Message
window.onload = function () {
    alert("🌿 Welcome to My Village Website!");
};

// Smooth Scrolling
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Live Date and Time
function updateTime() {
    const now = new Date();

    document.getElementById("time").innerHTML =
        now.toLocaleDateString() + " | " +
        now.toLocaleTimeString();
}

setInterval(updateTime, 1000);

// Back to Top Button
const topBtn = document.createElement("button");
topBtn.innerHTML = "⬆ Top";
topBtn.id = "topBtn";
document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.padding = "10px 15px";
topBtn.style.background = "green";
topBtn.style.color = "white";
topBtn.style.border = "none";
topBtn.style.borderRadius = "5px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";

window.onscroll = function () {
    if (document.documentElement.scrollTop > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

topBtn.onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};