
import { useEffect, useRef, useState } from "react";
import API from "../../services/api";
import "../../styles/public/Gallery.css";

function Gallery() {
    const [galleryItems, setGalleryItems] = useState([]);
    const [visibleGalleryIds, setVisibleGalleryIds] = useState(() => new Set());
    const galleryContainerRef = useRef(null);
    const supportsIntersectionObserver =
        typeof window !== "undefined" && "IntersectionObserver" in window;

    useEffect(() => {
        const fetchGallery = async () => {
            try {
                const response = await API.get("/gallery/active");

                setGalleryItems(
                    response.data.data || response.data
                );
            } catch (error) {
                console.error("Error fetching gallery:", error);
            }
        };

        fetchGallery();
    }, []);

    useEffect(() => {
        const cards = galleryContainerRef.current?.querySelectorAll(
            "[data-gallery-id]"
        );

        if (!cards?.length || !supportsIntersectionObserver) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const newlyVisibleIds = [];

                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        newlyVisibleIds.push(entry.target.dataset.galleryId);
                        observer.unobserve(entry.target);
                    }
                });

                if (newlyVisibleIds.length > 0) {
                    setVisibleGalleryIds((currentIds) => {
                        const nextIds = new Set(currentIds);
                        newlyVisibleIds.forEach((id) => nextIds.add(id));
                        return nextIds;
                    });
                }
            },
            { threshold: 0.15 }
        );

        cards.forEach((card) => observer.observe(card));
        return () => observer.disconnect();
    }, [galleryItems, supportsIntersectionObserver]);

    return (
        <div className="gallery-page">

            <section className="gallery-header">
                <div className="gallery-header-content">
                    <p className="gallery-eyebrow">Life in motion</p>
                    <h1>Our <span>Gallery</span></h1>
                    <p>
                        A closer look at the gear, sports and moments that keep us
                        moving.
                    </p>
                </div>
                <div className="gallery-header-orbit" aria-hidden="true" />
            </section>

            <section className="gallery-section">

                <div className="gallery-container" ref={galleryContainerRef}>
                    {galleryItems.map((item, index) => (
                        <article
                            className={`gallery-card${index % 2 ? " gallery-card--reverse" : ""}${
                                visibleGalleryIds.has(String(item._id)) ||
                                !supportsIntersectionObserver
                                    ? " is-visible"
                                    : ""
                            }`}
                            key={item._id}
                            data-gallery-id={item._id}
                        >
                            <img
                                src={`http://localhost:5000${item.image}`}
                                alt={item.title}
                                loading="lazy"
                            />

                            <div className="gallery-info">
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        </article>
                    ))}
                </div>

                {galleryItems.length === 0 && (
                    <p className="no-gallery">
                        No gallery images available yet.
                    </p>
                )}

            </section>

        </div>
    );
}

export default Gallery;
