/*=====================toggle icon bar==============================*/

let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active')
}

/*=====================scroll section active link==============================*/

let sections = document.querySelectorAll('section');
let navlinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navlinks.forEach(link => {
                link.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };

    });

    /* ======================sticky navbar==================*/
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    /*====================remove toggle icon and navbar========================*/

    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

/*====================scroll reveal========================*/
ScrollReveal({
    distance: '80px',
    duration: 2000,
    delay: 200,

});

ScrollReveal().reveal('.home-content, heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .skills-container, .project-box, .contact-form', { origin: 'button' });
ScrollReveal().reveal('home-content h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('home-content p, .about-content', { origin: 'right' });

/*====================types js========================*/
const typed = new Typed('.multiple-text', {
    strings: ['Electronics and Communication Engineer', 'Frontend Developer','Passionate Full Stack Developer'],
    typeSpeed: 70,
    backspeed: 70,
    backDelay: 1000,
    loop: true
});

/* ==================== Contact Form (EmailJS) ==================== */

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    // Basic validation
    if (!name || !email || !message) {
        alert("Please fill all required fields (*)");
        return;
    }

    emailjs.send("Service_portfolio", "template_em47xya", {
        from_name: name,
        from_email: email,
        phone: phone,
        message: message,
    })
        .then(() => {
            alert("✅ Message sent successfully!");
            form.reset();
        })
        .catch((error) => {
            alert("❌ Failed to send message. Please try again later.");
            console.error("EmailJS Error:", error);
        });
});
