// ============================================
// ONLYCARSUSADOS - JAVASCRIPT PRINCIPAL (MULTIPÁGINA)
// ============================================

(function() {
    
    // --- Referencias DOM ---
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const navCenter = document.getElementById('navCenter');
    const overlay = document.getElementById('overlay');
    const userBtn = document.getElementById('userBtn');
    const userDropdown = document.getElementById('userDropdown');
    
    // --- Header scroll effect ---
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
    
    // --- Menú hamburguesa ---
    if (menuToggle && navCenter && overlay) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            navCenter.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = navCenter.classList.contains('active') ? 'hidden' : '';
        });
        
        overlay.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navCenter.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
            
            const filtrosSidebar = document.getElementById('filtrosSidebar');
            const filtrosOverlay = document.getElementById('filtrosOverlay');
            if (filtrosSidebar) filtrosSidebar.classList.remove('active');
            if (filtrosOverlay) filtrosOverlay.classList.remove('active');
        });
    }
    
    // --- Cerrar menú al hacer click en un link ---
    document.querySelectorAll('.nav-link').forEach(function(link) {
        link.addEventListener('click', function() {
            if (menuToggle) menuToggle.classList.remove('active');
            if (navCenter) navCenter.classList.remove('active');
            if (overlay) overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // --- Dropdown de usuario ---
    if (userBtn && userDropdown) {
        userBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.classList.toggle('active');
        });
        
        document.addEventListener('click', function(e) {
            if (!userBtn.contains(e.target) && !userDropdown.contains(e.target)) {
                userDropdown.classList.remove('active');
            }
        });
    }
    
    // --- Menú desplegable "Contacto" ---
    const navDropdown = document.querySelector('.nav-item-dropdown');
    const navDropdownLink = document.querySelector('.nav-link-dropdown');

    if (navDropdown && navDropdownLink) {
        navDropdownLink.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            navDropdown.classList.toggle('active');
        });
        
        document.addEventListener('click', function(e) {
            if (!navDropdown.contains(e.target)) {
                navDropdown.classList.remove('active');
            }
        });
        
        document.querySelectorAll('.nav-dropdown-item').forEach(function(item) {
            item.addEventListener('click', function() {
                navDropdown.classList.remove('active');
            });
        });
    }
    
    // --- Marcar link activo según página actual ---
    (function() {
        const currentPath = window.location.pathname;
        let pageName = currentPath.split('/').pop();
        if (pageName === '' || pageName === 'index.html' || !pageName) {
            pageName = 'index.html';
        }
        
        document.querySelectorAll('.nav-link').forEach(function(link) {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === pageName) {
                link.classList.add('active');
            }
        });
    })();
    
    // --- Hero slideshow (solo en index.html) ---
    const heroSlides = document.querySelectorAll('.hero-slide');
    if (heroSlides.length > 1) {
        let currentSlide = 0;
        const totalSlides = heroSlides.length;
        
        setInterval(function() {
            heroSlides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % totalSlides;
            heroSlides[currentSlide].classList.add('active');
        }, 5000);
    }
    
    // --- Carrusel de destacados (solo en index.html) ---
    const carouselTrack = document.getElementById('carouselTrack');
    if (carouselTrack) {
        const carouselPrev = document.getElementById('carouselPrev');
        const carouselNext = document.getElementById('carouselNext');
        const carouselDots = document.getElementById('carouselDots');
        
        const carouselCards = carouselTrack.querySelectorAll('.carousel-card');
        let carouselIndex = 0;
        
        carouselCards.forEach(function(_, index) {
            const dot = document.createElement('div');
            dot.classList.add('carousel-dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', function() { goToSlide(index); });
            carouselDots.appendChild(dot);
        });
        
        const dots = carouselDots.querySelectorAll('.carousel-dot');
        
        function updateDots() {
            dots.forEach(function(dot, index) {
                dot.classList.toggle('active', index === carouselIndex);
            });
        }
        
        function goToSlide(index) {
            carouselIndex = index;
            const cardWidth = carouselCards[0].offsetWidth + 24;
            carouselTrack.scrollTo({
                left: cardWidth * index,
                behavior: 'smooth'
            });
            updateDots();
        }
        
        carouselPrev.addEventListener('click', function() {
            carouselIndex = Math.max(0, carouselIndex - 1);
            goToSlide(carouselIndex);
        });
        
        carouselNext.addEventListener('click', function() {
            carouselIndex = Math.min(carouselCards.length - 1, carouselIndex + 1);
            goToSlide(carouselIndex);
        });
        
        carouselTrack.addEventListener('scroll', function() {
            const cardWidth = carouselCards[0].offsetWidth + 24;
            const newIndex = Math.round(carouselTrack.scrollLeft / cardWidth);
            if (newIndex !== carouselIndex && newIndex >= 0 && newIndex < carouselCards.length) {
                carouselIndex = newIndex;
                updateDots();
            }
        });
    }
    
    // --- Búsqueda por texto (index.html) ---
    const searchBtnHome = document.getElementById('searchBtnHome');
    if (searchBtnHome) {
        const searchInput = document.querySelector('.search-input');
        
        function realizarBusqueda() {
            const texto = searchInput.value.toLowerCase().trim();
            if (texto) {
                window.location.href = 'pages/comprar.html?buscar=' + encodeURIComponent(texto);
            } else {
                window.location.href = 'pages/comprar.html';
            }
        }
        
        searchBtnHome.addEventListener('click', realizarBusqueda);
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                realizarBusqueda();
            }
        });
    }
    
    // =============================================
    // DATOS DE AUTOS
    // =============================================
    const autosData = [
        { id: 1, marca: 'Toyota', modelo: 'Corolla XEI', anio: 2022, precio: 22500, km: 35000, ubicacion: 'Palermo, CABA', estado: 'stock', combustible: 'nafta', transmision: 'automatica', imagen: '../galeria/Toyota Corolla XEI 2022.jpg', fecha: '2024-10-15', duenos: 1 },
        { id: 2, marca: 'Volkswagen', modelo: 'Golf GTI', anio: 2021, precio: 28900, km: 48000, ubicacion: 'Belgrano, CABA', estado: 'stock', combustible: 'nafta', transmision: 'automatica', imagen: '../galeria/Volkswagen Golf GTI 2021.webp', fecha: '2024-10-10', duenos: 2 },
        { id: 3, marca: 'Ford', modelo: 'Ranger XLT', anio: 2023, precio: 35000, km: 15000, ubicacion: 'San Isidro, GBA', estado: 'stock', combustible: 'diesel', transmision: 'automatica', imagen: '../galeria/Ford Ranger XLT 2023.jpg', fecha: '2024-10-18', duenos: 1 },
        { id: 4, marca: 'Honda', modelo: 'Civic EX', anio: 2020, precio: 19500, km: 62000, ubicacion: 'Recoleta, CABA', estado: 'modificado', combustible: 'nafta', transmision: 'manual', imagen: '../galeria/Honda Civic EX 2020.jpg', fecha: '2024-09-28', duenos: 2 },
        { id: 5, marca: 'Chevrolet', modelo: 'Cruze LTZ', anio: 2021, precio: 18500, km: 41000, ubicacion: 'Caballito, CABA', estado: 'stock', combustible: 'nafta', transmision: 'automatica', imagen: '../galeria/Chevrolet Cruze LTZ 2021.jpg', fecha: '2024-10-05', duenos: 1 },
        { id: 6, marca: 'BMW', modelo: 'Serie 3 320i', anio: 2022, precio: 42000, km: 28000, ubicacion: 'Puerto Madero, CABA', estado: 'stock', combustible: 'nafta', transmision: 'automatica', imagen: '../galeria/BMW Serie 3 320i 2022.jpg', fecha: '2024-10-20', duenos: 1 },
        { id: 7, marca: 'Mercedes Benz', modelo: 'A200', anio: 2021, precio: 38000, km: 32000, ubicacion: 'Nordelta, GBA', estado: 'stock', combustible: 'nafta', transmision: 'automatica', imagen: '../galeria/Mercedes Benz A200 2021.jpg', fecha: '2024-10-12', duenos: 1 },
        { id: 8, marca: 'Audi', modelo: 'A4 2.0T', anio: 2020, precio: 35000, km: 55000, ubicacion: 'Olivos, GBA', estado: 'modificado', combustible: 'nafta', transmision: 'automatica', imagen: '../galeria/Audi A4 2.0T 2020.jpg', fecha: '2024-09-15', duenos: 3 },
        { id: 9, marca: 'Toyota', modelo: 'Hilux SRX', anio: 2023, precio: 45000, km: 12000, ubicacion: 'Pilar, GBA', estado: 'stock', combustible: 'diesel', transmision: 'automatica', imagen: '../galeria/Toyota Hilux SRX 2023.jpg', fecha: '2024-10-22', duenos: 1 },
        { id: 10, marca: 'Volkswagen', modelo: 'T-Cross Highline', anio: 2022, precio: 24000, km: 30000, ubicacion: 'Vicente López, GBA', estado: 'stock', combustible: 'nafta', transmision: 'automatica', imagen: '../galeria/Volkswagen T-Cross Highline 2022.jpg', fecha: '2024-10-08', duenos: 1 },
        { id: 11, marca: 'Ford', modelo: 'Focus SE', anio: 2019, precio: 14500, km: 78000, ubicacion: 'Avellaneda, GBA', estado: 'modificado', combustible: 'nafta', transmision: 'manual', imagen: '../galeria/Ford Focus SE 2019.jpg', fecha: '2024-09-20', duenos: 2 },
        { id: 12, marca: 'Chevrolet', modelo: 'Onix Premier', anio: 2023, precio: 19000, km: 8000, ubicacion: 'Quilmes, GBA', estado: 'stock', combustible: 'nafta', transmision: 'automatica', imagen: '../galeria/Chevrolet Onix Premier 2023.webp', fecha: '2024-10-25', duenos: 1 }
    ];
    
    // =============================================
    // LIGHTBOX - GALERÍA FUNCIONAL
    // =============================================
    const lightboxOverlay = document.getElementById('lightboxOverlay');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxGaleria = document.getElementById('lightboxGaleria');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightboxNavPrev = document.getElementById('lightboxNavPrev');
    const lightboxNavNext = document.getElementById('lightboxNavNext');
    const lightboxDots = document.getElementById('lightboxDots');
    const lightboxContador = document.getElementById('lightboxContador');
    const lightboxInfo = document.getElementById('lightboxInfo');

    let lightboxAutoActual = null;
    let lightboxImagenIndex = 0;
    let lightboxImagenes = [];
    let currentAutoIndex = -1;

    function abrirLightbox(auto) {
        lightboxAutoActual = auto;
        lightboxImagenIndex = 0;
        lightboxImagenes = [auto.imagen];
        
        currentAutoIndex = -1;
        for (let i = 0; i < autosData.length; i++) {
            if (autosData[i].id === auto.id) {
                currentAutoIndex = i;
                break;
            }
        }
        
        actualizarFlechasExternas();
        
        const existingImages = lightboxGaleria.querySelectorAll('img');
        existingImages.forEach(function(img) { img.remove(); });
        
        lightboxImagenes.forEach(function(url, index) {
            const img = document.createElement('img');
            img.src = url;
            img.alt = auto.marca + ' ' + auto.modelo;
            img.loading = 'lazy';
            if (index === 0) img.classList.add('active');
            lightboxGaleria.insertBefore(img, lightboxPrev);
        });
        
        lightboxDots.innerHTML = '';
        lightboxImagenes.forEach(function(_, index) {
            const dot = document.createElement('span');
            dot.classList.add('lightbox-dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', function() { irAImagen(index); });
            lightboxDots.appendChild(dot);
        });
        
        actualizarContador();
        
        if (lightboxImagenes.length <= 1) {
            lightboxPrev.style.display = 'none';
            lightboxNext.style.display = 'none';
        } else {
            lightboxPrev.style.display = 'flex';
            lightboxNext.style.display = 'flex';
        }
        
        actualizarInfoAuto(auto);
        
        lightboxOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function actualizarInfoAuto(auto) {
        lightboxInfo.innerHTML = 
            '<div class="lightbox-info-precio">USD ' + auto.precio.toLocaleString() + '</div>' +
            '<div class="lightbox-info-modelo">' + auto.marca + ' ' + auto.modelo + '</div>' +
            '<div class="lightbox-info-grid">' +
                '<div class="lightbox-info-item"><i class="fas fa-calendar-alt"></i> <strong>Año:</strong> ' + auto.anio + '</div>' +
                '<div class="lightbox-info-item"><i class="fas fa-tachometer-alt"></i> <strong>Kilometraje:</strong> ' + auto.km.toLocaleString() + ' km</div>' +
                '<div class="lightbox-info-item"><i class="fas fa-map-marker-alt"></i> <strong>Ubicación:</strong> ' + auto.ubicacion + '</div>' +
                '<div class="lightbox-info-item"><i class="fas fa-gas-pump"></i> <strong>Combustible:</strong> ' + auto.combustible + '</div>' +
                '<div class="lightbox-info-item"><i class="fas fa-cog"></i> <strong>Transmisión:</strong> ' + auto.transmision + '</div>' +
                '<div class="lightbox-info-item"><i class="fas fa-tag"></i> <strong>Estado:</strong> ' + (auto.estado === 'stock' ? 'Stock' : 'Modificado') + '</div>' +
                '<div class="lightbox-info-item"><i class="fas fa-user"></i> <strong>Dueños:</strong> ' + auto.duenos + '</div>' +
                '<div class="lightbox-info-item"><i class="fas fa-clock"></i> <strong>Publicado:</strong> ' + auto.fecha + '</div>' +
            '</div>' +
            '<button class="lightbox-contacto-btn" id="lightboxContactoBtn">' +
                '<i class="fab fa-whatsapp"></i> Contactar al vendedor' +
            '</button>';
        
        document.getElementById('lightboxContactoBtn').addEventListener('click', function() {
            window.location.href = 'ayuda.html';
        });
    }

    function navegarEntrePublicaciones(direccion) {
        if (currentAutoIndex === -1) return;
        
        const autosGrid = document.getElementById('autosGrid');
        
        if (autosGrid) {
            const cards = autosGrid.querySelectorAll('.auto-card');
            const idsVisibles = [];
            cards.forEach(function(card) {
                idsVisibles.push(parseInt(card.getAttribute('data-id')));
            });
            
            let targetAuto = null;
            let targetRealIndex = -1;
            
            if (direccion === 1) {
                for (let i = currentAutoIndex + 1; i < autosData.length; i++) {
                    if (idsVisibles.indexOf(autosData[i].id) !== -1) {
                        targetAuto = autosData[i];
                        targetRealIndex = i;
                        break;
                    }
                }
            } else {
                for (let i = currentAutoIndex - 1; i >= 0; i--) {
                    if (idsVisibles.indexOf(autosData[i].id) !== -1) {
                        targetAuto = autosData[i];
                        targetRealIndex = i;
                        break;
                    }
                }
            }
            
            if (targetAuto) {
                currentAutoIndex = targetRealIndex;
                abrirLightbox(targetAuto);
            }
        } else {
            const nuevoIndex = currentAutoIndex + direccion;
            if (nuevoIndex >= 0 && nuevoIndex < autosData.length) {
                currentAutoIndex = nuevoIndex;
                abrirLightbox(autosData[nuevoIndex]);
            }
        }
    }

    function actualizarFlechasExternas() {
        if (currentAutoIndex === -1) return;
        
        const autosGrid = document.getElementById('autosGrid');
        let hayAnterior = false;
        let haySiguiente = false;
        
        if (autosGrid) {
            const cards = autosGrid.querySelectorAll('.auto-card');
            const idsVisibles = [];
            cards.forEach(function(card) {
                idsVisibles.push(parseInt(card.getAttribute('data-id')));
            });
            
            for (let i = currentAutoIndex - 1; i >= 0; i--) {
                if (idsVisibles.indexOf(autosData[i].id) !== -1) {
                    hayAnterior = true;
                    break;
                }
            }
            
            for (let i = currentAutoIndex + 1; i < autosData.length; i++) {
                if (idsVisibles.indexOf(autosData[i].id) !== -1) {
                    haySiguiente = true;
                    break;
                }
            }
        } else {
            hayAnterior = currentAutoIndex > 0;
            haySiguiente = currentAutoIndex < autosData.length - 1;
        }
        
        lightboxNavPrev.style.opacity = hayAnterior ? '1' : '0.3';
        lightboxNavPrev.style.pointerEvents = hayAnterior ? 'auto' : 'none';
        lightboxNavNext.style.opacity = haySiguiente ? '1' : '0.3';
        lightboxNavNext.style.pointerEvents = haySiguiente ? 'auto' : 'none';
    }

    function cerrarLightbox() {
        lightboxOverlay.classList.remove('active');
        document.body.style.overflow = '';
        lightboxAutoActual = null;
        currentAutoIndex = -1;
    }

    function irAImagen(index) {
        const imagenes = lightboxGaleria.querySelectorAll('img');
        if (imagenes.length === 0) return;
        
        imagenes[lightboxImagenIndex].classList.remove('active');
        lightboxImagenIndex = (index + imagenes.length) % imagenes.length;
        imagenes[lightboxImagenIndex].classList.add('active');
        
        actualizarContador();
        actualizarDots();
    }

    function imagenAnterior() {
        irAImagen(lightboxImagenIndex - 1);
    }

    function imagenSiguiente() {
        irAImagen(lightboxImagenIndex + 1);
    }

    function actualizarContador() {
        const imagenes = lightboxGaleria.querySelectorAll('img');
        lightboxContador.textContent = (lightboxImagenIndex + 1) + '/' + imagenes.length;
    }

    function actualizarDots() {
        const dots = lightboxDots.querySelectorAll('.lightbox-dot');
        dots.forEach(function(dot, index) {
            dot.classList.toggle('active', index === lightboxImagenIndex);
        });
    }

    if (lightboxClose) lightboxClose.addEventListener('click', cerrarLightbox);

    if (lightboxOverlay) {
        lightboxOverlay.addEventListener('click', function(e) {
            if (e.target === lightboxOverlay) cerrarLightbox();
        });
    }

    if (lightboxPrev) lightboxPrev.addEventListener('click', function(e) { e.stopPropagation(); imagenAnterior(); });
    if (lightboxNext) lightboxNext.addEventListener('click', function(e) { e.stopPropagation(); imagenSiguiente(); });
    if (lightboxNavPrev) lightboxNavPrev.addEventListener('click', function(e) { e.stopPropagation(); navegarEntrePublicaciones(-1); });
    if (lightboxNavNext) lightboxNavNext.addEventListener('click', function(e) { e.stopPropagation(); navegarEntrePublicaciones(1); });

    document.addEventListener('keydown', function(e) {
        if (!lightboxAutoActual) return;
        if (e.key === 'Escape') cerrarLightbox();
        else if (e.key === 'ArrowLeft') imagenAnterior();
        else if (e.key === 'ArrowRight') imagenSiguiente();
    });
    
    // =============================================
    // INICIALIZAR LISTADO DE AUTOS
    // =============================================
    function inicializarListadoAutos() {
        const autosGrid = document.getElementById('autosGrid');
        if (!autosGrid) return;
        
        let autosFiltrados = autosData.slice();
        
        function renderAutos(autos) {
            autosGrid.innerHTML = '';
            
            if (autos.length === 0) {
                autosGrid.innerHTML = 
                    '<div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">' +
                        '<i class="fas fa-car" style="font-size: 3rem; color: var(--gris-300); margin-bottom: 16px; display: block;"></i>' +
                        '<h3 style="color: var(--gris-500); margin-bottom: 8px;">No se encontraron vehículos</h3>' +
                        '<p style="color: var(--gris-400);">Intentá ajustar los filtros de búsqueda</p>' +
                    '</div>';
                document.getElementById('resultadosCount').textContent = '0 vehículos encontrados';
                return;
            }
            
            document.getElementById('resultadosCount').textContent = autos.length + ' vehículos encontrados';
            
            autos.forEach(function(auto) {
                const card = document.createElement('div');
                card.classList.add('auto-card');
                card.setAttribute('data-id', auto.id);
                
                card.innerHTML = 
                    '<div class="auto-card-image">' +
                        '<img src="' + auto.imagen + '" alt="' + auto.marca + ' ' + auto.modelo + '" loading="lazy">' +
                        '<span class="auto-card-estado ' + (auto.estado === 'stock' ? 'estado-stock' : 'estado-modificado') + '">' +
                            (auto.estado === 'stock' ? 'Stock' : 'Modificado') +
                        '</span>' +
                    '</div>' +
                    '<div class="auto-card-body">' +
                        '<div class="auto-card-precio">USD ' + auto.precio.toLocaleString() + '</div>' +
                        '<div class="auto-card-modelo">' + auto.marca + ' ' + auto.modelo + '</div>' +
                        '<div class="auto-card-detalles">' +
                            '<span><i class="fas fa-calendar-alt"></i> ' + auto.anio + '</span>' +
                            '<span><i class="fas fa-tachometer-alt"></i> ' + auto.km.toLocaleString() + ' km</span>' +
                            '<span><i class="fas fa-gas-pump"></i> ' + auto.combustible + '</span>' +
                        '</div>' +
                        '<div class="auto-card-ubicacion">' +
                            '<i class="fas fa-map-marker-alt"></i> ' + auto.ubicacion +
                        '</div>' +
                    '</div>';
                
                card.addEventListener('click', function() {
                    abrirLightbox(auto);
                });
                
                autosGrid.appendChild(card);
            });
        }
        
        const urlParams = new URLSearchParams(window.location.search);
        const buscarParam = urlParams.get('buscar');
        
        if (buscarParam) {
            const texto = buscarParam.toLowerCase().trim();
            autosFiltrados = autosData.filter(function(auto) {
                return auto.marca.toLowerCase().indexOf(texto) !== -1 ||
                       auto.modelo.toLowerCase().indexOf(texto) !== -1 ||
                       auto.ubicacion.toLowerCase().indexOf(texto) !== -1 ||
                       auto.combustible.toLowerCase().indexOf(texto) !== -1;
            });
        }
        
        renderAutos(autosFiltrados);
        
        const btnAplicar = document.getElementById('aplicarFiltros');
        if (btnAplicar) {
            btnAplicar.addEventListener('click', function() {
                const precioMin = parseInt(document.getElementById('precioMin').value) || 0;
                const precioMax = parseInt(document.getElementById('precioMax').value) || Infinity;
                const marca = document.getElementById('filtroMarca').value;
                const anioMin = parseInt(document.getElementById('anioMin').value) || 0;
                const anioMax = parseInt(document.getElementById('anioMax').value) || Infinity;
                const kmMax = parseInt(document.getElementById('filtroKm').value) || Infinity;
                const ubicacion = document.getElementById('filtroUbicacion').value;
                const estado = document.getElementById('filtroEstado').value;
                const combustible = document.getElementById('filtroCombustible').value;
                const transmision = document.getElementById('filtroTransmision').value;
                const antiguedad = parseInt(document.getElementById('filtroAntiguedad').value) || Infinity;
                
                const ahora = new Date();
                
                autosFiltrados = autosData.filter(function(auto) {
                    if (auto.precio < precioMin || auto.precio > precioMax) return false;
                    if (marca && auto.marca.toLowerCase() !== marca.toLowerCase()) return false;
                    if (auto.anio < anioMin || auto.anio > anioMax) return false;
                    if (auto.km > kmMax) return false;
                    if (ubicacion && auto.ubicacion.toLowerCase().indexOf(ubicacion.toLowerCase()) === -1) return false;
                    if (estado && auto.estado !== estado) return false;
                    if (combustible && auto.combustible !== combustible) return false;
                    if (transmision && auto.transmision !== transmision) return false;
                    
                    if (antiguedad < Infinity) {
                        const fechaPub = new Date(auto.fecha);
                        const diffDias = Math.floor((ahora - fechaPub) / (1000 * 60 * 60 * 24));
                        if (diffDias > antiguedad) return false;
                    }
                    
                    return true;
                });
                
                renderAutos(autosFiltrados);
                
                if (window.innerWidth <= 1024) {
                    document.getElementById('filtrosSidebar').classList.remove('active');
                    document.getElementById('filtrosOverlay').classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }
        
        const btnLimpiar = document.getElementById('limpiarFiltros');
        if (btnLimpiar) {
            btnLimpiar.addEventListener('click', function() {
                document.getElementById('precioMin').value = '';
                document.getElementById('precioMax').value = '';
                document.getElementById('filtroMarca').value = '';
                document.getElementById('anioMin').value = '';
                document.getElementById('anioMax').value = '';
                document.getElementById('filtroKm').value = '';
                document.getElementById('filtroUbicacion').value = '';
                document.getElementById('filtroEstado').value = '';
                document.getElementById('filtroCombustible').value = '';
                document.getElementById('filtroTransmision').value = '';
                document.getElementById('filtroAntiguedad').value = '';
                autosFiltrados = autosData.slice();
                renderAutos(autosFiltrados);
            });
        }
        
        const ordenarSelect = document.getElementById('ordenarSelect');
        if (ordenarSelect) {
            ordenarSelect.addEventListener('change', function() {
                const criterio = this.value;
                switch(criterio) {
                    case 'precio-asc': autosFiltrados.sort(function(a, b) { return a.precio - b.precio; }); break;
                    case 'precio-desc': autosFiltrados.sort(function(a, b) { return b.precio - a.precio; }); break;
                    case 'km-asc': autosFiltrados.sort(function(a, b) { return a.km - b.km; }); break;
                    case 'anio-desc': autosFiltrados.sort(function(a, b) { return b.anio - a.anio; }); break;
                    default: autosFiltrados.sort(function(a, b) { return new Date(b.fecha) - new Date(a.fecha); });
                }
                renderAutos(autosFiltrados);
            });
        }
        
        const btnMostrarFiltros = document.getElementById('btnMostrarFiltros');
        const filtrosSidebar = document.getElementById('filtrosSidebar');
        const filtrosOverlay = document.getElementById('filtrosOverlay');
        const filtrosToggle = document.getElementById('filtrosToggle');
        
        if (btnMostrarFiltros) {
            btnMostrarFiltros.addEventListener('click', function() {
                filtrosSidebar.classList.add('active');
                filtrosOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }
        
        if (filtrosOverlay) {
            filtrosOverlay.addEventListener('click', function() {
                filtrosSidebar.classList.remove('active');
                filtrosOverlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
        
        if (filtrosToggle) {
            filtrosToggle.addEventListener('click', function() {
                filtrosSidebar.classList.remove('active');
                filtrosOverlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
    }
    
    inicializarListadoAutos();
    
    // =============================================
    // FORMULARIOS
    // =============================================
    const formContacto = document.getElementById('formContacto');
    if (formContacto) {
        formContacto.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = formContacto.querySelector('.btn-contacto');
            const textoOriginal = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            btn.disabled = true;
            setTimeout(function() {
                mostrarToast('✅ ¡Consulta enviada con éxito! Te contactaremos pronto.');
                btn.innerHTML = textoOriginal;
                btn.disabled = false;
                formContacto.reset();
            }, 1500);
        });
    }
    
    const formVender = document.getElementById('formVender');
    if (formVender) {
        formVender.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = formVender.querySelector('.btn-vender');
            const textoOriginal = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Publicando...';
            btn.disabled = true;
            setTimeout(function() {
                mostrarToast('✅ ¡Tu vehículo fue enviado para revisión! Lo publicaremos pronto.');
                btn.innerHTML = textoOriginal;
                btn.disabled = false;
                formVender.reset();
            }, 1500);
        });
    }
    
    // =============================================
    // TOAST
    // =============================================
    function mostrarToast(mensaje) {
        const toast = document.createElement('div');
        toast.textContent = mensaje;
        toast.style.cssText = 
            'position: fixed; bottom: 24px; right: 24px;' +
            'background: #0F0F0F; color: #FFFFFF;' +
            'padding: 16px 24px; border-radius: 12px;' +
            'font-weight: 500; z-index: 3000;' +
            'box-shadow: 0 20px 50px rgba(0,0,0,0.15);' +
            'animation: fadeInUp 0.4s ease-out;' +
            'max-width: 400px; font-family: Inter, sans-serif;';
        
        document.body.appendChild(toast);
        
        setTimeout(function() {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s ease';
            setTimeout(function() { toast.remove(); }, 300);
        }, 3000);
    }
    
    // =============================================
    // ANIMACIONES SCROLL
    // =============================================
    const elementosAnimados = document.querySelectorAll('.section-header, .quienes-content, .contacto-content, .vender-content');
    if (elementosAnimados.length > 0 && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        
        elementosAnimados.forEach(function(el) {
            el.classList.add('fade-in');
            observer.observe(el);
        });
    }
    
    // =============================================
    // CERRAR CON ESCAPE
    // =============================================
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !lightboxAutoActual) {
            if (userDropdown) userDropdown.classList.remove('active');
            if (navDropdown) navDropdown.classList.remove('active');
            const fs = document.getElementById('filtrosSidebar');
            const fo = document.getElementById('filtrosOverlay');
            if (fs) fs.classList.remove('active');
            if (fo) fo.classList.remove('active');
            if (navCenter) navCenter.classList.remove('active');
            if (overlay) overlay.classList.remove('active');
            if (menuToggle) menuToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    console.log('🚗 Onlycarsusados - Sitio cargado correctamente');
    
})();