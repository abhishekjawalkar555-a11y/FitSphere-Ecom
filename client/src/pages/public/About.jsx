import { useEffect, useRef, useState } from "react";
import "../../styles/public/About.css";

function About() {
    const [aboutContentVisible, setAboutContentVisible] = useState(false);
    const [aboutQuoteVisible, setAboutQuoteVisible] = useState(false);
    const [aboutValuesVisible, setAboutValuesVisible] = useState(false);
    const aboutContentRef = useRef(null);
    const aboutQuoteRef = useRef(null);
    const aboutValuesRef = useRef(null);

    useEffect(() => {
        const section = aboutContentRef.current;

        if (!section || !("IntersectionObserver" in window)) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                setAboutContentVisible(entry.isIntersecting);
            },
            { threshold: 0.15 }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const section = aboutValuesRef.current;

        if (!section || !("IntersectionObserver" in window)) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                setAboutValuesVisible(entry.isIntersecting);
            },
            { threshold: 0.15 }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const section = aboutQuoteRef.current;

        if (!section || !("IntersectionObserver" in window)) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                setAboutQuoteVisible(entry.isIntersecting);
            },
            { threshold: 0.15 }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    return (
        <div className="about-page">
            <section className="about-hero">
                <div className="about-hero-content">
                    <p className="about-eyebrow">Move with purpose</p>
                    <h1>
                        About <span>FitSphere</span>
                    </h1>
                    <p className="about-hero-copy">
                        The right gear can make every workout, practice and game feel
                        like a step forward. FitSphere helps you find the equipment
                        to make that next step yours.
                    </p>
                </div>
                <div className="about-hero-orbit" aria-hidden="true" />
            </section>

            <section
                ref={aboutContentRef}
                className={`about-content${aboutContentVisible ? " is-visible" : ""}`}
            >
                <div className="about-content-heading">
                    <p className="about-eyebrow">Our story</p>
                    <h2>Who We Are</h2>
                    <p className="about-heading-intro">
                        Gear up for the way you love to move—whether you’re building
                        a routine, chasing a personal best or enjoying the game.
                    </p>
                    <p className="about-heading-detail">
                        At FitSphere, getting active should feel welcoming at every
                        stage. From a first workout to a favorite game, we’re here
                        to help you get ready for the way you choose to move.
                    </p>
                    <p className="about-heading-detail">
                        Start with what you enjoy, choose equipment that supports
                        it, and build your routine one session at a time. Every
                        small step can bring you closer to a goal that feels right
                        for you.
                    </p>
                </div>
                <div className="about-content-copy">
                    <p className="about-lead">
                        FitSphere is a home for people who love to move, train and play.
                    </p>
                    <p>
                        We bring sports and fitness equipment together in one place,
                        helping athletes, beginners and everyone in between find gear
                        that fits their goals.
                    </p>
                    <p>
                        From gym essentials to cricket, football and badminton
                        accessories, FitSphere is here to support your next session
                        and every step of your fitness journey.
                    </p>
                    <p>
                        We believe staying active should feel welcoming and achievable.
                        That is why we bring useful gear together for different goals,
                        experience levels and ways to move.
                    </p>
                    <p>
                        Finding the right equipment should feel straightforward, not
                        overwhelming. Explore essentials by sport or fitness goal and
                        choose what fits the way you like to move.
                    </p>
                    <p>
                        From a solo workout to a weekend match, we are here to help
                        you feel prepared for the activities that make movement part
                        of your everyday life.
                    </p>
                    <div className="about-journey" aria-label="The FitSphere journey">
                        <div className="about-journey-step">
                            <span>01</span>
                            <strong>Train</strong>
                        </div>
                        <div className="about-journey-step">
                            <span>02</span>
                            <strong>Play</strong>
                        </div>
                        <div className="about-journey-step">
                            <span>03</span>
                            <strong>Progress</strong>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-principles">
                <div className="about-principles-heading">
                    <p className="about-eyebrow">What guides us</p>
                    <h2>Movement should meet you where you are.</h2>
                    <p>
                        Every fitness journey is personal. We want to make it easier
                        to find your next step and enjoy the process along the way.
                    </p>
                </div>

                <div className="about-principle-grid">
                    <article className="about-principle-card">
                        <span>01</span>
                        <h3>Welcome every level</h3>
                        <p>
                            Whether you are trying a new activity or building on years
                            of practice, there is room to begin and keep growing.
                        </p>
                    </article>
                    <article className="about-principle-card">
                        <span>02</span>
                        <h3>Choose with purpose</h3>
                        <p>
                            Find useful equipment for the sports and workouts you
                            enjoy, so you can focus on the moments that matter.
                        </p>
                    </article>
                    <article className="about-principle-card">
                        <span>03</span>
                        <h3>Celebrate progress</h3>
                        <p>
                            Small, consistent efforts add up. We are here for every
                            practice, personal best and new beginning.
                        </p>
                    </article>
                </div>
            </section>

            <section
                ref={aboutQuoteRef}
                className={`about-quote${aboutQuoteVisible ? " is-visible" : ""}`}
            >
                <blockquote>
                    “Progress is built one practice, one rep and one step at a time.”
                </blockquote>
                <p>THE FITSPHERE MINDSET</p>
            </section>

            <section
                ref={aboutValuesRef}
                className={`about-values${aboutValuesVisible ? " is-visible" : ""}`}
            >
                <div className="about-card">
                    <h3>Our Mission</h3>
                    <p>
                        To make quality sports and fitness equipment
                        accessible to everyone, help people feel ready for their
                        next workout or game, and encourage a healthy, active lifestyle.
                    </p>
                </div>

                <div className="about-card">
                    <h3>Our Vision</h3>
                    <p>
                        To become a trusted destination for sports and
                        fitness lovers by offering dependable products, a welcoming
                        shopping experience and reliable customer support.
                    </p>
                </div>
            </section>
        </div>
    );
}

export default About;