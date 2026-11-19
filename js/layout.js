document.addEventListener("DOMContentLoaded", function () {
    // 1. Codul pentru Bara de Navigare
    const navbarHTML = `
    <nav class="navbar navbar-expand-lg navbar-dark bg-navy sticky-top shadow-sm">
        <nav class="navbar navbar-expand-lg navbar-dark bg-navy sticky-top shadow-sm">
        <div class="container-fluid px-3 px-lg-4">
            <a class="navbar-brand d-flex align-items-center fw-bold text-wrap" href="index.html">
                <i class="bi bi-mortarboard-fill text-gold me-2 fs-4 flex-shrink-0"></i>
                <span class="fs-6">Școala Gimnazială „Ioniță Sandu Sturdza” Săucești</span>
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#meniuPrincipal">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="meniuPrincipal">
                <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
                    <li class="nav-item">
                        <a class="nav-link" href="index.html">Acasă</a>
                    </li>

                    <!-- Dropdown: Despre Școală -->
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                            Despre Școală
                        </a>
                        <ul class="dropdown-menu dropdown-menu-custom shadow border-0">
                            <li><a class="dropdown-item" href="istoric.html">Istoricul școlii</a></li>
                            <li><a class="dropdown-item" href="cadre-didactice.html">Cadre didactice</a></li>
                            <li><a class="dropdown-item" href="oferta-educationala.html">Oferta educațională</a></li>
                            <li><hr class="dropdown-divider"></li>
                            <li><h6 class="dropdown-header text-uppercase small text-muted">Organizare</h6></li>
                            <li><a class="dropdown-item" href="organizare.html">Organizare generală</a></li>
                            <li><a class="dropdown-item" href="organizare.html#roi">ROI (Regulament Intern)</a></li>
                            <li><a class="dropdown-item" href="organizare.html#pdi">PDI (Dezvoltare Instituțională)</a></li>
                        </ul>
                    </li>

                    <!-- Dropdown: Elevi & Părinți -->
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                            Elevi & Părinți
                        </a>
                        <ul class="dropdown-menu dropdown-menu-custom shadow border-0">
                            <li><a class="dropdown-item" href="inscrieri-pregatitoare.html">Înscrieri clasa pregătitoare</a></li>
                            <li><a class="dropdown-item" href="burse.html">Burse 2025–2026</a></li>
                            <li><a class="dropdown-item" href="evaluare-nationala.html">Evaluarea Națională</a></li>
                            <li><hr class="dropdown-divider"></li>
                            <li><a class="dropdown-item" href="adrese-utile.html">Adrese utile</a></li>
                        </ul>
                    </li>

                    <!-- Dropdown: Activități -->
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                            Activități
                        </a>
                        <ul class="dropdown-menu dropdown-menu-custom shadow border-0">
                            <li><a class="dropdown-item" href="evenimente-proiecte.html">Evenimente și proiecte</a></li>
                            <li><a class="dropdown-item" href="calendar-activitati.html">Calendarul activităților</a></li>
                            <li><a class="dropdown-item" href="revista-scolii.html">Revista școlii</a></li>
                            <li><a class="dropdown-item" href="galerie-foto.html">Galerie foto</a></li>
                        </ul>
                    </li>

                    <li class="nav-item">
                        <a class="nav-link" href="noutati.html">Noutăți</a>
                    </li>

                    <li class="nav-item">
                        <a class="nav-link" href="index.html#contact">Contact</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
    `;

    // 2. Codul pentru Footer
    const footerHTML = `
    <footer class="bg-navy text-white py-4 mt-auto">
        <div class="container text-center">
            <p class="mb-1 fw-semibold">Școala Gimnazială „Ioniță Sandu Sturdza” Săucești</p>
            <p class="small text-white-50 mb-2">
                Localitatea Săucești, Județul Bacău • Tel: 0234 / 215 338 • Email: scoalaissturdza@gmail.com
            </p>
            <small class="text-white-50">© 2026 Toate drepturile rezervate.</small>
        </div>
    </footer>
    `;

    // 3. Inserarea lor automată în pagină
    const navbarPlaceholder = document.getElementById("navbar-placeholder");
    const footerPlaceholder = document.getElementById("footer-placeholder");

    if (navbarPlaceholder) navbarPlaceholder.innerHTML = navbarHTML;
    if (footerPlaceholder) footerPlaceholder.innerHTML = footerHTML;

    // 4. Evidențierea automată a paginii active în meniu
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".navbar .nav-link, .navbar .dropdown-item").forEach(link => {
        const linkHref = link.getAttribute("href");
        if (linkHref === currentPage) {
            link.classList.add("active");
            // Dacă link-ul e într-un dropdown, evidențiem și categoria părinte
            const parentDropdown = link.closest(".dropdown");
            if (parentDropdown) {
                parentDropdown.querySelector(".dropdown-toggle").classList.add("active");
            }
        }
    });
});