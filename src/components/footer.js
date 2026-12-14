const footer = document.getElementById("footer");

footer.innerHTML = `
    <div class="footer-main">
        <section class="footer-brand" aria-label="Cafe information">
            <a class="footer-logo" href="index.html">Cafe</a>
            <p>Freshly brewed coffee, homemade treats, and a cozy place to make yourself at home.</p>
        </section>

        <section class="footer-column" aria-labelledby="footer-location-title">
            <h2 id="footer-location-title">Visit us</h2>
            <address>
                123 Coffee Street<br />
                Your City, Your Country
            </address>
            <a class="footer-text-link" href="https://maps.google.com/?q=123+Coffee+Street+Your+City" target="_blank" rel="noopener noreferrer">
                Get directions <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
            </a>
        </section>

        <section class="footer-column" aria-labelledby="footer-hours-title">
            <h2 id="footer-hours-title">Opening hours</h2>
            <ul class="footer-hours">
                <li><span>Monday – Friday</span><span>7:00 AM – 6:00 PM</span></li>
                <li><span>Saturday – Sunday</span><span>8:00 AM – 7:00 PM</span></li>
            </ul>
        </section>

        <nav class="footer-column" aria-label="Footer navigation">
            <h2>Explore</h2>
            <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="src/pages/menu/menu.html">Our coffee</a></li>
                <li><a href="src/pages/about/about.html">Our story</a></li>
                <li><a href="src/pages/contact/contact.html#footer-contact">Contact</a></li>
            </ul>
        </nav>

        <section class="footer-column" id="footer-contact" aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title">Say hello</h2>
            <a class="footer-text-link" href="tel:+15551234567">
                <i class="fa-solid fa-phone" aria-hidden="true"></i> +1 (555) 123-4567
            </a>
            <a class="footer-text-link" href="mailto:hello@yourcafe.com">
                <i class="fa-solid fa-envelope" aria-hidden="true"></i> hello@yourcafe.com
            </a>
            <div class="footer-socials" aria-label="Social media">
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <i class="fa-brands fa-instagram" aria-hidden="true"></i>
                </a>
                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <i class="fa-brands fa-facebook-f" aria-hidden="true"></i>
                </a>
                <a href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                    <i class="fa-brands fa-tiktok" aria-hidden="true"></i>
                </a>
            </div>
        </section>
    </div>

    <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} Cafe. All rights reserved.</p>
        <a href="index.html">Back to home <i class="fa-solid fa-arrow-up" aria-hidden="true"></i></a>
    </div>
`;