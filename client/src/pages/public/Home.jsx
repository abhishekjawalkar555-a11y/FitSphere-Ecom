
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import API from "../../services/api";
import heroImage from "../../assets/hero.png";
import "../../styles/public/Home.css";

function Home() {
    const [categories, setCategories] = useState([]);
    const [websiteContent, setWebsiteContent] = useState([]);
    const [whyChooseVisible, setWhyChooseVisible] = useState(false);
    const [trainingGuideVisible, setTrainingGuideVisible] = useState(false);
    const whyChooseRef = useRef(null);
    const trainingGuideRef = useRef(null);
    const supportsIntersectionObserver =
        typeof window !== "undefined" && "IntersectionObserver" in window;

    useEffect(() => {
        const fetchHomeData = async () => {
            try {
                const [categoryResponse, contentResponse] = await Promise.all([
                    API.get("/categories/active"),
                    API.get("/website-content/active"),
                ]);

                setCategories(
                    categoryResponse.data.data || categoryResponse.data
                );

                const content =
                    contentResponse.data.data || contentResponse.data;

                setWebsiteContent(
                    content.filter((item) => item.isActive !== false)
                );
            } catch (error) {
                console.error("Error fetching home page data:", error);
            }
        };

        fetchHomeData();
    }, []);

    useEffect(() => {
        const section = whyChooseRef.current;

        if (!section) {
            return;
        }

        if (!section || !supportsIntersectionObserver) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                setWhyChooseVisible(entry.isIntersecting);
            },
            { threshold: 0.15 }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, [supportsIntersectionObserver]);

    useEffect(() => {
        const section = trainingGuideRef.current;

        if (!section || !supportsIntersectionObserver) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                setTrainingGuideVisible(entry.isIntersecting);
            },
            { threshold: 0.15 }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, [supportsIntersectionObserver]);

    const getSection = (section) =>
        websiteContent.find((item) => item.section === section);

    const hero = getSection("home-hero");
    const welcome = getSection("home-welcome");
    const whyChoose = getSection("home-why-choose");
    const activeCategories = categories.filter(
        (category) => category.isActive !== false
    );
    return (
        <div className="home-page">

            {/* Hero Section */}
            <section className="hero-section">
                <img
                    className="hero-background-image"
                    src={
                        hero?.image
                            ? `http://localhost:5000${hero.image}`
                            : heroImage
                    }
                    alt=""
                    aria-hidden="true"
                />
                <div className="hero-content">
                    <h1>
                        {hero?.title || (
                            <>
                                Gear Up. <span>Train Hard.</span>
                                <br />
                                Achieve More.
                            </>
                        )}
                    </h1>

                    <p>
                        {hero?.description ||
                            "Discover quality sports and fitness equipment designed to help you perform at your best. Find dependable gear for training, practice, and game day."}
                    </p>

                    <Link to="/products" className="hero-btn">
                        Explore Products
                    </Link>
                </div>
            </section>

            {/* Categories Section */}
            <section className="categories-section">
                <h2>Shop by Category</h2>

                <p className="categories-subtitle">
                    Explore our wide range of sports and fitness equipment, with options for everyday workouts, team sports, and active lifestyles.
                </p>

                <div className="categories-marquee">
                    <div className="categories-track">
                        {[0, 1].map((copy) => (
                            <div
                                className="categories-group"
                                key={copy}
                                aria-hidden={copy === 1}
                            >
                                {activeCategories.map((category) => (
                                    <Link
                                        to={`/categories/${category._id}`}
                                        className="category-card"
                                        key={`${category._id}-${copy}`}
                                        tabIndex={copy === 1 ? -1 : undefined}
                                    >
                                        {category.image && (
                                            <img
                                                src={`http://localhost:5000${category.image}`}
                                                alt={category.name}
                                            />
                                        )}

                                        <h3>{category.name}</h3>
                                        <p>{category.description}</p>
                                    </Link>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                {activeCategories.length === 0 && (
                    <p>No categories available yet.</p>
                )}
            </section>

            {/* Welcome Section */}
            <section className="welcome-section">
                <h2>
                    {welcome?.title || "Welcome to FitSphere"}
                </h2>

                <p>
                    {welcome?.description ||
                        "FitSphere is your destination for quality sports and fitness equipment. Whether you are a beginner or a professional athlete, we provide equipment to support your fitness journey. Explore trusted essentials for your workouts, favorite sports, and the goals you are working toward."}
                </p>
            </section>

            <section
                ref={trainingGuideRef}
                className={`training-guide${
                    trainingGuideVisible || !supportsIntersectionObserver
                        ? " is-visible"
                        : ""
                }`}
            >
                <div className="training-guide-heading">
                    <p className="training-guide-eyebrow">Make it count</p>
                    <h2>A better session starts before the first rep.</h2>
                    <p>
                        Small choices can make it easier to stay consistent,
                        comfortable and ready for your next challenge.
                    </p>
                </div>

                <div className="training-guide-grid">
                    <article className="training-guide-card">
                        <span>01</span>
                        <h3>Set one clear focus</h3>
                        <p>
                            Choose a goal for today’s session. A simple plan helps
                            you spend less time deciding and more time moving.
                        </p>
                    </article>
                    <article className="training-guide-card">
                        <span>02</span>
                        <h3>Choose gear that fits</h3>
                        <p>
                            Comfortable, dependable equipment lets you focus on
                            your technique and enjoy the activity.
                        </p>
                    </article>
                    <article className="training-guide-card">
                        <span>03</span>
                        <h3>Build in recovery</h3>
                        <p>
                            Give your body time to rest between hard sessions.
                            Steady progress comes from balance and consistency.
                        </p>
                    </article>
                </div>

                <Link className="training-guide-link" to="/products">
                    Find your training essentials <span aria-hidden="true">→</span>
                </Link>
            </section>

            {/* Why Choose FitSphere Section */}
            <section
                ref={whyChooseRef}
                className={`why-choose-section${
                    whyChooseVisible || !supportsIntersectionObserver
                        ? " is-visible"
                        : ""
                }`}
            >
                <h2>
                    {whyChoose?.title || "Why Choose FitSphere?"}
                </h2>

                <p className="why-subtitle">
                    {whyChoose?.description ||
                        "Everything you need to support your sports and fitness journey, from getting started to reaching your next personal milestone."}
                </p>

                <div className="why-container">
                    {whyChoose?.content?.items?.length > 0 ? (
                        whyChoose.content.items.map((item, index) => (
                            <div className="why-card" key={index}>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        ))
                    ) : (
                        <>
                            <div className="why-card">
                                <h3>Wide Product Range</h3>
                                <p>
                                    Explore equipment for gym, cricket,
                                    football, badminton and many more activities,
                                    all in one place.
                                </p>
                            </div>

                            <div className="why-card">
                                <h3>Quality Products</h3>
                                <p>
                                    Find reliable sports and fitness equipment
                                    for your training and performance, whether
                                    you are at home, in the gym, or on the field.
                                </p>
                            </div>

                            <div className="why-card">
                                <h3>Customer Support</h3>
                                <p>
                                    Get assistance in choosing the right
                                    equipment for your needs and make your next
                                    purchase with confidence.
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </section>

        </div>
    );
}

export default Home;
