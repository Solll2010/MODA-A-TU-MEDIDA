/* ===================================================
   MODA A TU MEDIDA - script.js
   Funcionalidades interactivas para el sitio web
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ===============================================
       1. MENÚ RESPONSIVE (MENÚ HAMBURGUESA) Y STICKY
       =============================================== */
    const menuBtn = document.querySelector('.menu-btn');
    const navUl = document.querySelector('nav ul');
    const header = document.querySelector('.header');

    if (menuBtn && navUl) {
        menuBtn.addEventListener('click', () => {
            navUl.classList.toggle('active');
            
            // Cambiar icono entre 'fa-bars' y 'fa-xmark'
            const icon = menuBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-xmark');
            }
        });

        // Cerrar menú al hacer clic en un enlace
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', () => {
                navUl.classList.remove('active');
                const icon = menuBtn.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-xmark');
                }
            });
        });
    }

    // Efecto de sombra adicional en Header al hacer scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 3px 12px rgba(0,0,0,.08)';
        }
    });

    /* ===============================================
       2. BOTÓN "VOLVER ARRIBA" (BACK TO TOP)
       =============================================== */
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    document.body.appendChild(backToTopBtn);

    // Estilos dinámicos para el botón Volver Arriba
    Object.assign(backToTopBtn.style, {
        position: 'fixed',
        bottom: '90px',
        right: '25px',
        width: '45px',
        height: '45px',
        backgroundColor: '#0B2345',
        color: '#FFFFFF',
        border: 'none',
        borderRadius: '50%',
        cursor: 'pointer',
        display: 'none',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '18px',
        zIndex: '999',
        boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
        transition: 'all 0.3s ease'
    });

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ===============================================
       3. ANIMACIÓN SCROLL REVEAL
       =============================================== */
    const observerOptions = {
        threshold: 0.15
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Seleccionar elementos para animar
    const animatedElements = document.querySelectorAll('.card, .about, .services, .benefits, .gallery, .testimonials');
    animatedElements.forEach(el => {
        el.classList.add('reveal-hidden');
        revealOnScroll.observe(el);
    });

    /* ===============================================
       4. ENVÍO DE FORMULARIO DE COTIZACIÓN VÍA WHATSAPP
       =============================================== */
    const cotizacionForm = document.querySelector('#form-cotizacion');

    if (cotizacionForm) {
        cotizacionForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Capturar datos del formulario
            const nombre = document.querySelector('#nombre')?.value.trim();
            const email = document.querySelector('#email')?.value.trim();
            const telefono = document.querySelector('#telefono')?.value.trim();
            const producto = document.querySelector('#producto')?.value;
            const cantidad = document.querySelector('#cantidad')?.value;
            const fecha = document.querySelector('#fecha')?.value;
            const mensaje = document.querySelector('#mensaje')?.value.trim();

            if (!nombre || !telefono || !producto) {
                alert('Por favor, completa los campos requeridos.');
                return;
            }

            // Construir mensaje estructurado para WhatsApp
            const numeroWhatsApp = '51972566158';
            let texto = `*NUEVA SOLICITUD DE COTIZACIÓN - MODA A TU MEDIDA*\n\n`;
            texto += `👤 *Cliente:* ${nombre}\n`;
            if (email) texto += `📧 *Correo:* ${email}\n`;
            texto += `📱 *Teléfono:* ${telefono}\n`;
            texto += `👗 *Producto/Servicio:* ${producto}\n`;
            if (cantidad) texto += `🔢 *Cantidad:* ${cantidad}\n`;
            if (fecha) texto += `📅 *Fecha Requerida:* ${fecha}\n`;
            if (mensaje) texto += `📝 *Detalles/Descripción:* ${mensaje}\n`;

            // Codificar URL y abrir enlace
            const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;
            window.open(url, '_blank');
        });
    }

    /* ===============================================
       5. GALERÍA LIGHTBOX (PARA LA PÁGINA GALERIA)
       =============================================== */
    const galleryImages = document.querySelectorAll('.gallery-grid img');

    if (galleryImages.length > 0) {
        // Crear elementos Modal del Lightbox
        const lightboxModal = document.createElement('div');
        lightboxModal.className = 'lightbox-modal';
        lightboxModal.innerHTML = `
            <span class="lightbox-close">&times;</span>
            <img class="lightbox-content" id="lightbox-img" alt="Imagen ampliada">
        `;
        document.body.appendChild(lightboxModal);

        // Estilos dinámicos para el Lightbox
        Object.assign(lightboxModal.style, {
            display: 'none',
            position: 'fixed',
            zIndex: '2000',
            left: '0',
            top: '0',
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(11, 35, 69, 0.9)',
            justifyContent: 'center',
            alignItems: 'center'
        });

        const lightboxImg = lightboxModal.querySelector('#lightbox-img');
        const closeBtn = lightboxModal.querySelector('.lightbox-close');

        Object.assign(lightboxImg.style, {
            maxWidth: '85%',
            maxHeight: '85%',
            borderRadius: '8px',
            boxShadow: '0 5px 25px rgba(0,0,0,0.5)'
        });

        Object.assign(closeBtn.style, {
            position: 'absolute',
            top: '20px',
            right: '35px',
            color: '#FFFFFF',
            fontSize: '40px',
            fontWeight: 'bold',
            cursor: 'pointer'
        });

        // Abrir modal
        galleryImages.forEach(img => {
            img.style.cursor = 'pointer';
            img.addEventListener('click', () => {
                lightboxModal.style.display = 'flex';
                lightboxImg.src = img.src;
            });
        });

        // Cerrar modal
        closeBtn.addEventListener('click', () => {
            lightboxModal.style.display = 'none';
        });

        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                lightboxModal.style.display = 'none';
            }
        });
    }
});