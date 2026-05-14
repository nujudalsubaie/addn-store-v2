
function FeaturedProducts() {
    const featured = (window.products || []).slice(0, 3);
    const [current, setCurrent] = React.useState(0);

    if (featured.length === 0) return null;

    const prev = () => setCurrent(i => (i - 1 + featured.length) % featured.length);
    const next = () => setCurrent(i => (i + 1) % featured.length);

    const p = featured[current];

    const styles = {
        wrapper: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
            padding: "1.5rem",
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: "10px",
            maxWidth: "340px",
            margin: "0 auto",
        },
        title: {
            fontSize: "0.75rem",
            fontWeight: "bold",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#6b7280",
            marginBottom: "0.5rem",
        },
        controls: {
            display: "flex",
            alignItems: "center",
            gap: "1.5rem",
        },
        arrowBtn: {
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: "1px solid #e5e7eb",
            background: "#f3f4f6",
            cursor: "pointer",
            fontSize: "1.1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
        },
        card: {
            textAlign: "center",
            width: "200px",
        },
        category: {
            fontSize: "0.75rem",
            color: "#6b7280",
            textTransform: "uppercase",
        },
        name: {
            fontWeight: "bold",
            fontSize: "1rem",
            margin: "0.3rem 0",
            color: "#1f2937",
        },
        price: {
            color: "#2563eb",
            fontWeight: "bold",
            fontSize: "1.1rem",
            marginBottom: "0.8rem",
        },
        btn: {
            padding: "0.4rem 1rem",
            fontSize: "0.85rem",
            borderRadius: "4px",
            border: "none",
            background: "#f59e0b",
            color: "#1f2937",
            fontWeight: "bold",
            cursor: "pointer",
        },
        dots: {
            display: "flex",
            gap: "0.4rem",
        },
        dot: (active) => ({
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: active ? "#2563eb" : "#d1d5db",
            cursor: "pointer",
            border: "none",
            padding: 0,
        }),
    };

    return (
        <div style={styles.wrapper}>
            <div style={styles.title}>✨ Editor's Picks</div>

            <div style={styles.controls}>
                <button style={styles.arrowBtn} onClick={prev}>‹</button>
                <div style={styles.card}>
                    <div style={styles.category}>{p.category}</div>
                    <div style={styles.name}>{p.name}</div>
                    <div style={styles.price}>${p.price.toFixed(2)}</div>
                    <button
                        style={styles.btn}
                        onClick={() => window.addToCart && window.addToCart(p.id)}
                    >
                        Add to Cart
                    </button>
                </div>
                <button style={styles.arrowBtn} onClick={next}>›</button>
            </div>

            <div style={styles.dots}>
                {featured.map((_, i) => (
                    <button
                        key={i}
                        style={styles.dot(i === current)}
                        onClick={() => setCurrent(i)}
                    />
                ))}
            </div>
        </div>
    );
}

// Mount when the DOM element exists (called after products load)
function mountFeaturedCarousel() {
    const root = document.getElementById("react-featured");
    if (root && window.React && window.ReactDOM) {
        ReactDOM.render(<FeaturedProducts />, root);
    }
}
