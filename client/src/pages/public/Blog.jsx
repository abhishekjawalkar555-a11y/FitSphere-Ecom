import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import blogImage from "../../assets/Blog.png";
import "../../styles/public/Blog.css";

const stories = [
    {
        id: "build-your-basics",
        category: "Training",
        readTime: "5 min read",
        title: "Build your training setup around the basics",
        excerpt:
            "A great routine does not need a room full of equipment. Start with a few versatile essentials and build from there.",
        theme: "training",
        paragraphs: [
            "The best training setup is one you will use consistently. Before adding specialist equipment, think about the activities you enjoy and the space you have available.",
            "A supportive mat, a set of resistance bands and a pair of well-fitting shoes can cover a surprising range of workouts. Choose reliable essentials that suit your routine, then add equipment as your goals evolve.",
            "Keep your gear easy to reach and your plan simple. A setup that removes friction makes it easier to show up, move well and keep progressing."
        ]
    },
    {
        id: "make-recovery-count",
        category: "Recovery",
        readTime: "4 min read",
        title: "Make recovery part of your training plan",
        excerpt:
            "Rest days are not missed opportunities. Thoughtful recovery helps you return to your next session ready to move.",
        theme: "recovery",
        paragraphs: [
            "Training is only one part of getting stronger. Sleep, hydration and lower-intensity movement all help your body adapt between demanding sessions.",
            "Try an easy walk, gentle mobility work or a relaxed cycle on a lighter day. Keep the effort comfortable and pay attention to how you feel rather than chasing another personal best.",
            "Recovery looks different for everyone. Build a routine you can sustain, and give yourself room to adjust when your body needs more rest."
        ]
    },
    {
        id: "gear-up-for-game-day",
        category: "Game day",
        readTime: "6 min read",
        title: "Get game-day ready with gear that fits",
        excerpt:
            "Comfort, fit and sport-specific support can help you focus on the game instead of adjusting your equipment.",
        theme: "game-day",
        paragraphs: [
            "The right equipment should feel dependable from warm-up to the final play. Start with the requirements of your sport, then check sizing, fit and the conditions you usually play in.",
            "Break in new footwear before an important match, inspect protective equipment regularly and replace worn items when they no longer offer the support you need.",
            "A quick gear check before you leave can make game day feel more organized. Pack the essentials, bring water and leave yourself time to warm up."
        ]
    }
];

function Blog() {
    const [visibleSections, setVisibleSections] = useState({
        feed: false,
        stories: false,
        cta: false
    });
    const feedRef = useRef(null);
    const storiesRef = useRef(null);
    const ctaRef = useRef(null);

    useEffect(() => {
        const sections = [
            { element: feedRef.current, name: "feed" },
            { element: storiesRef.current, name: "stories" },
            { element: ctaRef.current, name: "cta" }
        ].filter((section) => section.element);

        if (!sections.length || !("IntersectionObserver" in window)) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const section = sections.find(
                        (item) => item.element === entry.target
                    );

                    if (section) {
                        setVisibleSections((current) => ({
                            ...current,
                            [section.name]: entry.isIntersecting
                        }));
                    }
                });
            },
            { threshold: 0.15 }
        );

        sections.forEach(({ element }) => observer.observe(element));
        return () => observer.disconnect();
    }, []);

    return (
        <main className="blog-page">
            <section className="blog-hero">
                <div className="blog-hero-copy">
                    <p className="blog-eyebrow">The FitSphere Journal</p>
                    <h1>
                        Move well.
                        <br />
                        <span>Live stronger.</span>
                    </h1>
                    <p>
                        Practical ideas for training, recovery and finding the gear
                        that helps you enjoy every step of your journey.
                    </p>
                    <a className="blog-hero-link" href="#latest-stories">
                        Explore the latest stories <span aria-hidden="true">→</span>
                    </a>
                </div>

                <div className="blog-hero-visual">
                    <img src={blogImage} alt="Sports and fitness equipment" />
                    <div className="blog-hero-note">
                        <span>FIELD NOTES</span>
                        <strong>Ideas for your next move</strong>
                    </div>
                </div>
            </section>

            <section
                ref={feedRef}
                className={`blog-feed${visibleSections.feed ? " is-visible" : ""}`}
                id="latest-stories"
            >
                <div className="blog-section-heading">
                    <div>
                        <p className="blog-eyebrow">Read. Learn. Move.</p>
                        <h2>Latest stories</h2>
                    </div>
                    <p>
                        Useful advice for wherever you are in your sports and fitness
                        journey.
                    </p>
                </div>

                <div className="blog-post-grid">
                    {stories.map((story, index) => (
                        <article className="blog-post-card" key={story.id}>
                            <div
                                className={`blog-post-art blog-post-art--${story.theme}`}
                                aria-hidden="true"
                            >
                                <span className="blog-art-number">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <span className="blog-art-label">{story.category}</span>
                            </div>
                            <div className="blog-post-body">
                                <div className="blog-post-meta">
                                    <span>{story.category}</span>
                                    <span>{story.readTime}</span>
                                </div>
                                <h3>{story.title}</h3>
                                <p>{story.excerpt}</p>
                                <a className="blog-read-link" href={`#${story.id}`}>
                                    Read story <span aria-hidden="true">→</span>
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section
                ref={storiesRef}
                className={`blog-story-list${visibleSections.stories ? " is-visible" : ""}`}
                aria-label="Featured articles"
            >
                {stories.map((story, index) => (
                    <article className="blog-story" id={story.id} key={story.id}>
                        <div className="blog-story-index" aria-hidden="true">
                            {String(index + 1).padStart(2, "0")}
                        </div>
                        <div className="blog-story-content">
                            <p className="blog-eyebrow">
                                {story.category} <span>·</span> {story.readTime}
                            </p>
                            <h2>{story.title}</h2>
                            <p className="blog-story-intro">{story.excerpt}</p>
                            {story.paragraphs.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                            <Link className="blog-products-link" to="/products">
                                Find your next essential <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </article>
                ))}
            </section>

            <section
                ref={ctaRef}
                className={`blog-cta${visibleSections.cta ? " is-visible" : ""}`}
            >
                <p className="blog-eyebrow">Your next move starts here</p>
                <h2>Find the gear that gets you going.</h2>
                <Link to="/products">Explore FitSphere gear</Link>
            </section>
        </main>
    );
}

export default Blog;
