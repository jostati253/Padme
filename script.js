/* ============================================
   CONFIGURACIÓN GENERAL
   ============================================ */

const CONFIG = {
    WHATSAPP_NUMBER: '51987202044', // RELLENA AQUÍ TU NÚMERO DE WHATSAPP (ej: 51987654321)
    EVENT_DATE: new Date('2026-03-29T15:00:00').getTime(),
    LOCATION: 'Parque Canino Esperanza, Magdalena, Lima'
};

/* ============================================
   ELEMENTOS DEL DOM
   ============================================ */

const elements = {
    preloader: document.getElementById('preloader'),
    reveal: document.getElementById('reveal'),
    mainContent: document.getElementById('mainContent'),
    btnBegin: document.getElementById('btnBegin'),
    btnWhatsApp: document.getElementById('btnWhatsApp'),
    btnCopyDetails: document.getElementById('btnCopyDetails'),
    btnMaps: document.getElementById('btnMaps'),
    toast: document.getElementById('toast'),
    daysEl: document.getElementById('days'),
    hoursEl: document.getElementById('hours'),
    minutesEl: document.getElementById('minutes'),
};

/* ============================================
   FUNCIONES DE UTILIDAD
   ============================================ */

function showToast(message, duration = 3000) {
    elements.toast.textContent = message;
    elements.toast.classList.add('show');
    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, duration);
}

function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

/* ============================================
   ANIMACIÓN DE PRELOADER
   ============================================ */

elements.btnBegin.addEventListener('click', startExperience);

function startExperience() {

    elements.btnBegin.disabled = true;

    gsap.to(elements.preloader, {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.inOut',
        onComplete: () => {
            elements.preloader.style.display = 'none';
            showReveal();
        }
    });
}

/* ============================================
   REVEAL CINEMATOGRÁFICO
   ============================================ */

function showReveal() {
    elements.reveal.style.display = 'flex';

    const tl = gsap.timeline({
        onComplete: () => {
            elements.mainContent.style.display = 'block';

            gsap.fromTo(
                '#hero',
                { opacity: 0, y: 100 },
                { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
            );

            const sections = document.querySelectorAll('#story, #details, #countdown, #actions, #celebration');
            sections.forEach((section, index) => {
                gsap.fromTo(
                    section,
                    { opacity: 0 },
                    {
                        opacity: 1,
                        duration: 0.8,
                        ease: 'power2.out',
                        delay: 0.5 + (index * 0.2)
                    }
                );
            });

            gsap.to(elements.reveal, {
                opacity: 0,
                duration: 0.8,
                ease: 'power2.inOut',
                delay: 0.2,
                onComplete: () => {
                    elements.reveal.style.display = 'none';
                    startCountdown();
                }
            });
        }
    });

    tl.to('.reveal__paw-trail', { opacity: 1, duration: 0.4 }, 0)
        .to('.reveal__paw-trail', { opacity: 0, duration: 0.4 }, 0.6)
        .to('.reveal__text', { opacity: 0, scale: 1.5, duration: 0.8 }, 0.2)
        .to(elements.reveal, { backgroundColor: 'rgba(248, 246, 243, 0.95)', duration: 0.6 }, 1.2);
}

/* ============================================
   COUNTDOWN
   ============================================ */

let countdownInterval;

function startCountdown() {
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
}

function updateCountdown() {
    const now = new Date().getTime();
    const timeLeft = CONFIG.EVENT_DATE - now;

    if (timeLeft < 0) {
        clearInterval(countdownInterval);
        elements.daysEl.textContent = '0';
        elements.hoursEl.textContent = '0';
        elements.minutesEl.textContent = '0';
        return;
    }

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));

    updateNumber(elements.daysEl, days);
    updateNumber(elements.hoursEl, hours);
    updateNumber(elements.minutesEl, minutes);
}

function updateNumber(element, newValue) {
    const currentValue = parseInt(element.textContent);

    if (currentValue !== newValue) {
        gsap.to(element, {
            y: -20,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => {
                element.textContent = String(newValue).padStart(2, '0');
                gsap.fromTo(element,
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' }
                );
            }
        });
    }
}

/* ============================================
   FUNCIONES DE INTERACCIÓN
   ============================================ */

elements.btnWhatsApp.addEventListener('click', () => {
    if (!CONFIG.WHATSAPP_NUMBER) {
        showToast('⚠️ Configura tu número de WhatsApp en script.js');
        return;
    }

    const message = encodeURIComponent(
        `Hola! 👋 Quiero confirmar mi asistencia al cumpleaños de Padme 🐶\n\n` +
        `📅 Domingo 29 de marzo a las 3:00 p.m.\n` +
        `📍 Parque Canino Esperanza, Magdalena\n\n` +
        `¡Espero estar ahí para celebrar! 🎉`
    );

    const whatsappUrl = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappUrl, '_blank');

    showToast('Abriendo WhatsApp... 💬');
});

elements.btnCopyDetails.addEventListener('click', () => {
    const eventDetails =
        `🐾 CUMPLEAÑOS DE PADME 🐾\n\n` +
        `📅 Fecha: Domingo 29 de marzo de 2026\n` +
        `🕐 Hora: 3:00 p.m.\n` +
        `📍 Lugar: Parque Canino Esperanza\n` +
        `🗺️ Distrito: Magdalena\n\n` +
        `¡Ven a celebrar el primer año de Padme! ✨`;

    navigator.clipboard.writeText(eventDetails).then(() => {
        showToast('📋 Detalles copiados al portapapeles');
    }).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = eventDetails;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('📋 Detalles copiados al portapapeles');
    });
});

elements.btnMaps.addEventListener('click', () => {
    const mapsUrl = `https://www.google.com/maps/search/Parque+Canino+Esperanza+Magdalena+Lima`;
    window.open(mapsUrl, '_blank');
    showToast('Abriendo Google Maps... 🗺️');
});

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);

    document.querySelectorAll('#story, #details, #countdown, #actions, #celebration').forEach(section => {
        observer.observe(section);
    });
}

/* ============================================
   INTERACTIVIDAD ADICIONAL
   ============================================ */

document.querySelectorAll('.details__card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        gsap.to(this, {
            yPercent: -2,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    card.addEventListener('mouseleave', function () {
        gsap.to(this, {
            yPercent: 0,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';

        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

/* ============================================
   INICIALIZACIÓN
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    setupScrollAnimations();

    document.body.style.overflow = 'hidden';

    setTimeout(() => {
        document.body.style.overflow = 'auto';
    }, 5000);
});

/* ============================================
   UTILIDADES PARA MOBILE
   ============================================ */

const isMobile = () => window.innerWidth <= 768;

if (isMobile()) {
    gsap.set('body', { touchAction: 'manipulation' });
}

window.addEventListener('orientationchange', () => {
    setTimeout(() => {
        document.documentElement.style.height = '100%';
    }, 200);
});
