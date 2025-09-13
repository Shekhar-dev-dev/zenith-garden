import React, { useEffect, useRef } from "react";

const InfiniteScrollingCards = () => {
  const scrollerRef = useRef(null);

  const cardData = [
    { title: "Technical SEO Specialists", tags: ["COPY.AI", "GRAMMARLY", "NOTION"] },
    { title: "Content SEO Specialists", tags: ["COPY.AI", "GRAMMARLY", "NOTION", "ASANA"] },
    { title: "Digital Marketing Specialists", tags: ["HUBSPOT", "SALESFORCE"] },
    { title: "Motion Graph Designers", tags: ["ILLUSTRATOR", "PHOTOSHOP", "AFTER EFFECTS"] }
  ];

  // Triple duplicate for seamless infinite loop
  const duplicatedData = [...cardData, ...cardData, ...cardData];

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    let animationFrameId;
    let position = 0;
    const speed = 1.5;

    // width of one full set of cards
    const contentWidth = scroller.scrollWidth / 3;

    const animate = () => {
      position -= speed;

      // Reset position when one full cycle ends → jump back by 1 set instead of 0
      if (-position >= contentWidth) {
        position = 0;
      }

      scroller.style.transform = `translateX(${position}px)`;

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div
      style={{
        width: "100%",
        overflow: "hidden",
        position: "relative",
        padding: "40px 0",
        backgroundColor: "rgba(0, 0, 0, 0.59)",
        borderRadius: "12px",
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.2)",
      }}
    >
      {/* Gradient fade edges */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.59), transparent 10%, transparent 90%, rgba(0,0,0,0.59))",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Scroller */}
      <div
        ref={scrollerRef}
        style={{
          display: "flex",
          width: "max-content",
          willChange: "transform",
        }}
      >
        {duplicatedData.map((card, index) => (
          <div
            key={index}
            style={{
              flex: "0 0 auto",
              width: "290px",
              height: "360px",
              margin: "0 15px",
              borderRadius: "12px",
              backgroundColor: "#060e17",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "20px",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow =
                "0 8px 30px rgba(0, 0, 0, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 4px 20px rgba(0, 0, 0, 0.1)";
            }}
          >
            <h3
              style={{
                fontSize: "18px",
                fontWeight: 700,
                color: "#ffffff",
                textAlign: "center",
                marginBottom: "16px",
              }}
            >
              {card.title}
            </h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                justifyContent: "center",
              }}
            >
              {card.tags.map((tag, tagIndex) => (
                <span
                  key={tagIndex}
                  style={{
                    padding: "6px 12px",
                    backgroundColor: "#0b1524",
                    color: "#ffffff",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: 500,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfiniteScrollingCards;
