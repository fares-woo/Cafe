const contact = document.getElementById("contact");

contact.innerHTML = `
    <section class="contact-hero" aria-labelledby="contact-title">
        <div class="contact-hero-copy">
            <p class="contact-eyebrow">We’d love to hear from you</p>
            <h1 id="contact-title">Let’s make your day a little warmer.</h1>
            <p>
                Have a question, want to plan a visit, or simply want to say hello?
                Drop us a note or stop by for a cup.
            </p>
            <a class="contact-scroll-link" href="src/pages/contact/contact.html#contact-details">
                Find our cafe <i class="fa-solid fa-arrow-down" aria-hidden="true"></i>
            </a>
        </div>
        <div class="contact-hero-art" role="img" aria-label="A warm cup of coffee">
            <span class="contact-art-sun"></span>
            <span class="contact-art-steam contact-art-steam-one"></span>
            <span class="contact-art-steam contact-art-steam-two"></span>
            <span class="contact-art-cup"><span></span></span>
            <span class="contact-art-saucer"></span>
            <span class="contact-art-bean contact-art-bean-one"></span>
            <span class="contact-art-bean contact-art-bean-two"></span>
        </div>
    </section>

    <section class="contact-content" id="contact-details" aria-label="Contact details and message form">
        <div class="contact-information">
            <p class="contact-eyebrow">Come on in</p>
            <h2>A good cup is never far away.</h2>
            <p class="contact-intro">
                We’re right here in the neighborhood. Reach out or visit us—we’ll put the kettle on.
            </p>

            <div class="contact-detail">
                <span class="contact-detail-icon"><i class="fa-solid fa-location-dot" aria-hidden="true"></i></span>
                <div>
                    <h3>Visit us</h3>
                    <address>123 Coffee Street<br />Your City, Your Country</address>
                    <a href="https://maps.google.com/?q=123+Coffee+Street+Your+City" target="_blank" rel="noopener noreferrer">
                        Get directions <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    </a>
                </div>
            </div>

            <div class="contact-detail">
                <span class="contact-detail-icon"><i class="fa-solid fa-phone" aria-hidden="true"></i></span>
                <div>
                    <h3>Call us</h3>
                    <a href="tel:+15551234567">+1 (555) 123-4567</a>
                </div>
            </div>

            <div class="contact-detail">
                <span class="contact-detail-icon"><i class="fa-solid fa-envelope" aria-hidden="true"></i></span>
                <div>
                    <h3>Email us</h3>
                    <a href="mailto:hello@yourcafe.com">hello@yourcafe.com</a>
                </div>
            </div>

            <div class="contact-hours">
                <h3><i class="fa-regular fa-clock" aria-hidden="true"></i> Opening hours</h3>
                <p><span>Monday – Friday</span><span>7:00 AM – 6:00 PM</span></p>
                <p><span>Saturday – Sunday</span><span>8:00 AM – 7:00 PM</span></p>
            </div>
        </div>

        <form class="contact-form" id="contact-form">
            <p class="contact-eyebrow">Send a little note</p>
            <h2>How can we help?</h2>
            <p class="contact-form-intro">Fill in the details and your email app will open with your message ready to send.</p>

            <div class="contact-form-row">
                <div class="contact-field">
                    <label for="contact-name">Your name</label>
                    <input id="contact-name" name="name" type="text" autocomplete="name" placeholder="e.g. Alex Morgan" required>
                </div>
                <div class="contact-field">
                    <label for="contact-email">Email address</label>
                    <input id="contact-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
                </div>
            </div>

            <div class="contact-field">
                <label for="contact-subject">Subject</label>
                <input id="contact-subject" name="subject" type="text" placeholder="What would you like to chat about?" required>
            </div>

            <div class="contact-field">
                <label for="contact-message">Your message</label>
                <textarea id="contact-message" name="message" rows="5" placeholder="Write your message here..." required></textarea>
            </div>

            <button class="contact-submit" type="submit">
                Prepare email <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </button>
            <p class="contact-form-note" id="contact-form-note" aria-live="polite"></p>
        </form>
    </section>
`;

const contactForm = document.getElementById("contact-form");
const contactFormNote = document.getElementById("contact-form-note");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const subject = `[Cafe] ${formData.get("subject")}`;
    const body = [
        `Name: ${formData.get("name")}`,
        `Email: ${formData.get("email")}`,
        "",
        formData.get("message"),
    ].join("\n");

    contactFormNote.textContent = "Opening your email app. If it doesn’t open, email us at hello@yourcafe.com.";
    window.location.href = `mailto:hello@yourcafe.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});