const text = [
    "B.Tech Information Technology Student",
    "Web Developer",
    "Python Developer",
    "Java Developer",
    "AI Enthusiast"
];

let index = 0;
let char = 0;

function typeEffect() {
    if (char < text[index].length) {
        document.getElementById("typing").innerHTML += text[index].charAt(char);
        char++;
        setTimeout(typeEffect, 100);
    } else {
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {
    if (char > 0) {
        document.getElementById("typing").innerHTML = text[index].substring(0, char - 1);
        char--;
        setTimeout(eraseEffect, 50);
    } else {
        index = (index + 1) % text.length;
        setTimeout(typeEffect, 300);
    }
}

typeEffect();
ScrollReveal().reveal('.hero', {
    distance: '60px',
    duration: 1500,
    origin: 'top'
});

ScrollReveal().reveal('.about', {
    distance: '60px',
    duration: 1500,
    origin: 'left'
});

ScrollReveal().reveal('.projects', {
    distance: '60px',
    duration: 1500,
    origin: 'right'
});

ScrollReveal().reveal('.skills', {
    distance: '60px',
    duration: 1500,
    origin: 'bottom'
});

ScrollReveal().reveal('.certificates', {
    distance: '60px',
    duration: 1500,
    origin: 'left'
});

ScrollReveal().reveal('.contact', {
    distance: '60px',
    duration: 1500,
    origin: 'bottom'
});
tsParticles.load("tsparticles", {
  background: {
    color: "#0b1120"
  },
  particles: {
    number: {
      value: 60
    },
    color: {
      value: "#facc15"
    },
    links: {
      enable: true,
      color: "#facc15",
      distance: 150
    },
    move: {
      enable: true,
      speed: 2
    },
    size: {
      value: 2
    }
  }
});
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;

        const increment = target / 50;

       if (current < target) {
    counter.innerText = Math.ceil(current + increment);

    if (target % 1 !== 0) {
        counter.innerText = (current + increment).toFixed(2);
    }

    setTimeout(updateCounter, 20);
} else {
    if (target % 1 !== 0) {
        counter.innerText = target.toFixed(2);
    } else {
        counter.innerText = target + "+";
    }
}
    };

    updateCounter();
});
const topBtn = document.getElementById("topBtn");

window.onscroll = function () {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
window.addEventListener("load", function () {
    setTimeout(() => {
        document.getElementById("loader").classList.add("hide-loader");
    }, 2000);
});
window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width = progress + "%";
});
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width = progress + "%";

    const topBtn = document.getElementById("topBtn");

    topBtn.innerHTML = "↑ " + Math.round(progress) + "%";
});
    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.innerHTML = "☀️";
    } else {
        themeToggle.innerHTML = "🌙";
    }
});
