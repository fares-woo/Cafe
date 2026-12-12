const about = document.getElementById("about");

about.innerHTML = `
    <section class="about-hero" aria-labelledby="about-title">
        <div class="about-hero-content">
            <p class="about-eyebrow">Our story</p>
            <h1 id="about-title">A little warmth in every cup.</h1>
            <p class="about-hero-copy">
                Good coffee brings people together. We’re here to make your everyday pause
                feel a little more special, one freshly brewed cup at a time.
            </p>
            <a class="about-button" href="index.html#product">
                Find your favorite <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </a>
        </div>
        <div class="about-illustration" role="img" aria-label="Illustration of a freshly brewed cup of coffee">
            <span class="about-sun"></span>
            <span class="about-steam about-steam-one"></span>
            <span class="about-steam about-steam-two"></span>
            <span class="about-cup"><span></span></span>
            <span class="about-saucer"></span>
            <span class="about-bean about-bean-one"></span>
            <span class="about-bean about-bean-two"></span>
        </div>
    </section>

    <section class="about-story" aria-labelledby="story-title">
        <div class="about-story-heading">
            <p class="about-eyebrow">Made with care</p>
            <h2 id="story-title">A neighborhood cafe with heart.</h2>
        </div>
        <div class="about-story-copy">
            <p>
                We started with a simple idea: great coffee should come with a welcoming
                place to enjoy it. So we created a cozy corner for slow mornings, friendly
                catch-ups, and all the little moments in between.
            </p>
            <p>
                From carefully selected beans to the final pour, we take pride in serving
                coffee and treats made with care. Whether you stay a while or take your
                cup to go, there’s always a seat for you here.
            </p>
        </div>
    </section>

    <section class="about-values" aria-label="What makes our cafe special">
        <article class="about-value-card">
            <span class="about-value-icon"><i class="fa-solid fa-seedling" aria-hidden="true"></i></span>
            <h2>Thoughtful ingredients</h2>
            <p>Quality beans and good ingredients make every sip and bite worth slowing down for.</p>
        </article>
        <article class="about-value-card">
            <span class="about-value-icon"><i class="fa-solid fa-mug-hot" aria-hidden="true"></i></span>
            <h2>Made fresh, always</h2>
            <p>Every cup is prepared with attention, so your coffee is just the way you love it.</p>
        </article>
        <article class="about-value-card">
            <span class="about-value-icon"><i class="fa-solid fa-heart" aria-hidden="true"></i></span>
            <h2>A place for everyone</h2>
            <p>Come as you are, bring a friend, and make yourself at home in our little corner.</p>
        </article>
    </section>

    <section class="about-visit" aria-labelledby="visit-title">
        <div>
            <p class="about-eyebrow">Your table is waiting</p>
            <h2 id="visit-title">Make yourself at home.</h2>
        </div>
        <a class="about-button about-button-light" href="index.html">
            Visit our cafe <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </a>
    </section>
`;