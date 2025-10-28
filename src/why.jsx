import idea1 from "./ideas/idea1.jpeg"
import idea2 from "./ideas/idea2.jpeg"
import idea3 from "./ideas/idea3.jpeg"
import idea4 from "./ideas/idea4jpeg.jpeg"
export default function WhyChoose() {

    const benefits = [
        "We collaborate with you to design custom tattoos that mean something",
        "Every client is welcomed and treated with respect, from first-timers to full-body collectors",
        "Our space is meticulously clean, certified, and aligned with top safety protocols",
        "We listen closely, work patiently, and ensure you feel confident every step of the way",
    ]

    return (
        <div style={{backgroundColor: "#f5f5f5", minHeight: "100vh", padding: "30px 15px"}}>
            <div style={{maxWidth: "1400px", margin: "0 auto"}}>
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: "20px",
                    alignItems: "start"
                }}>
                {/* Left Column - Images */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                        <img
                            src= {idea1}
                            alt="Detailed arm sleeve tattoo"
                            style={{width: "100%", height: "300px", objectFit: "cover", borderRadius: "8px"}}
                        />
                        <img
                            src={idea2}
                            alt="Colorful face portrait tattoo"
                            style={{ width: "100%", height: "350px", objectFit: "cover", borderRadius: "8px" }}
                        />
                    </div>

                    {/* Center Column - Images */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                        <img
                            src= {idea3}
                            alt="Colorful floral and fruit tattoo"
                            style={{width: "100%", height: "250px", objectFit: "cover", borderRadius: "8px"}}
                        />
                        <img
                            src= {idea4}
                            alt="Black and grey portrait tattoo"
                            style={{ width: "100%", height: "400px", objectFit: "cover", borderRadius: "8px" }}
                        />
                    </div>


                    <div style={{backgroundColor: "#0066cc", color: "white", padding: "25px", borderRadius: "8px"}}>
                    <h1 style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "20px", lineHeight: "1.2" }}>
                            WHY CHOOSE INKED TATTOO STUDIOS?
                        </h1>

                        <p
                            style={{
                                fontSize: "18px",
                                fontWeight: "600",
                                marginBottom: "30px",
                                backgroundColor: "rgba(255, 255, 255, 0.2)",
                                padding: "15px",
                                borderRadius: "4px",
                            }}
                        >
                            Because your skin deserves more than average.
                        </p>

                        <p style={{ fontSize: "16px", lineHeight: "1.6", marginBottom: "30px" }}>
                            We're not just about ink—we're about experience. Choosing the right tattoo studio means trusting a team
                            that values:
                        </p>

                        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                            {benefits.map((benefit, index) => (
                                <div key={index} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                                    <span style={{ fontSize: "20px", marginTop: "2px", flexShrink: 0 }}>✓</span>
                                    <p style={{ fontSize: "15px", lineHeight: "1.5" }}>{benefit}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
