import { motion, AnimatePresence } from "framer-motion";
import "./App.css";
import { useEffect, useState } from "react";
import FlowerShower from "./FlowerShower";
import RSVPModal from "./RSPVModal";


let Eventlocation = 'https://www.google.com/maps/place/The+Elegance+Resort/@24.9108529,74.587235,17z/data=!3m1!4b1!4m9!3m8!1s0x39689f7cd03d1b77:0x7f417d8f7ad0e382!5m2!4m1!1i2!8m2!3d24.9108529!4d74.5898153!16s%2Fg%2F11dzdc6txw?entry=ttu&g_ep=EgoyMDI2MDExMS4wIKXMDSoKLDEwMDc5MjA3M0gBUAM%3D'
let mandirLocation = "https://maps.app.goo.gl/Z8fVi1UsG4xs1eAx7"
const EVENTS = {
    "26 April 2026": [
        {
            title: "Mehndi",
            time: "6:00 PM",
            location: mandirLocation,
            image: "/mehndi.jpg",
        },
    ],
    "27 April 2026": [
        {
            title: "Mata Pujan",
            time: "10:00 AM",
            location: mandirLocation,
            image: "/mataPujan.png",
        },
        {
            title: "Graba Night",
            time: "6:00 PM",
            location: mandirLocation,
            image: "/garba.png",
        },
    ],
    "28 April 2026": [
        {
            title: "Haldi",
            time: "11:00 AM",
            location: Eventlocation,
            image: "/haldi.jpg",
        },
        {
            title: "Sagai",
            time: "4:00 PM",
            location: Eventlocation,
            image: "/sagai.jpg",
        },
        {
            title: "Sangeet",
            time: "7:00 PM onwards",
            location: Eventlocation,
            image: "/sangeet.jpg",
        },
        {
            title: "After Party",
            time: "11:00 PM onwards",
            location: Eventlocation,
            image: "/afterParty.jpg",
        },
    ],
    "29 April 2026": [
        {
            title: "Mayra",
            time: "10:00 AM",
            location: Eventlocation,
            image: "/mayra.jpg",
        },
        {
            title: "Barat",
            time: "4:00 PM",
            location: Eventlocation,
            image: "/barat.jpg",
        },
        {
            title: "Reception",
            time: "7:00 PM onwards",
            location: Eventlocation,
            image: "/reception.jpg",
        },
        {
            title: "Phere",
            time: "4:00 AM onwards",
            location: mandirLocation,
            image: "/phere.jpg",
        },
    ],
};

export default function Invitation() {

    const dates = Object.keys(EVENTS);
    const [selectedDate, setSelectedDate] = useState(dates[0]);
    const weddingDate = new Date("2026-04-28T10:00:00"); // Haldi start time
    const [timeLeft, setTimeLeft] = useState(getTimeLeft());
    const [rsvpOpen, setRsvpOpen] = useState(false);

    function getTimeLeft() {
        const now = new Date();
        const diff = weddingDate - now;

        if (diff <= 0) {
            return { days: 0, hours: 0, minutes: 0 };
        }

        return {
            days: Math.floor(diff / (1000 * 60 * 60 * 24)),
            hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((diff / (1000 * 60)) % 60),
        };
    }

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(getTimeLeft());
        }, 60000); // update every minute

        return () => clearInterval(timer);
    }, []);

    return (

        <motion.div
            className="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <FlowerShower />
            {/* HERO */}
            <section className="hero">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >

                    <motion.p
                        className="ganesha-text"
                        initial={{ opacity: 0, letterSpacing: "1px" }}
                        animate={{ opacity: 1, letterSpacing: "3px" }}
                        transition={{ duration: 1.8, ease: "easeOut" }}
                    >
                        🕉 Om Ganeshaya Namah 🕉
                    </motion.p>

                    {/* Ganesh container */}
                    <div className="ganesh-wrapper">
                        <div className="ganesh-halo" />

                        <motion.img
                            src="/ganesh.png"
                            alt="Lord Ganesha"
                            className="ganesha-img"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                y: [0, -6, 0],
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />
                    </div>


                    <h1 aria-label="Wedding invitation for Dhrati and Ravi">
                        Dhrati & Ravi
                    </h1>

                    <div className="families">
                        <div className="family">
                            <strong>Bride</strong>
                            <p>Dhrati</p>
                            <span>
                                Daughter of Prahlad Thepadia & Vinita Thepadia
                            </span>
                        </div>

                        <div className="divider">|</div>

                        <div className="family">
                            <strong>Groom</strong>
                            <p>Ravi</p>
                            <span>
                                Son of Vimal Malpani & Neeru Malpani
                            </span>
                        </div>
                    </div>

                    <p className="tagline">
                        A celebration of love, laughter & forever
                    </p>

                    <p className="date">28 & 29 April 2026</p>
                </motion.div>
            </section>

            {/* EVENTS */}
            <section className="events">
                <h2>Wedding Festivities</h2>

                {/* DATE PILLS */}
                <div className="date-tabs">
                    {dates.map((date) => (
                        <button
                            key={date}
                            className={`date-pill ${selectedDate === date ? "active" : ""
                                }`}
                            onClick={() => setSelectedDate(date)}
                        >
                            {date}
                        </button>
                    ))}
                </div>

                {/* EVENTS FOR SELECTED DATE */}
                <div className="event-card">
                    <h3 className="event-date">{selectedDate}</h3>

                    {EVENTS[selectedDate].map((event) => (
                        <Event
                            key={event.title}
                            title={event.title}
                            time={event.time}
                            location={event.location}
                            image={event.image}
                        />
                    ))}
                </div>
            </section>


            {/* Meet Bride & Groom */}
            <section className="story">
                <h4 className="story-title">Meet the Bride & Groom</h4>

                <img
                    src="/dhravi.jpeg"
                    alt="Dhrati and Ravi"
                    className="story-image"
                />

                <p className="story-text">
                    We met in the most simple and unexpected way.
                    There was no big plan, no dramatic moment—just a conversation that felt easy from the start.
                    <br /><br />
                    Ravi was calm, thoughtful, and clear in his words.
                    Dhrati was a little clumsy, very romantic, and full of warmth.
                    <br /><br />
                    What began as a normal meeting slowly turned into comfort, understanding, and trust.
                    With time, we realized that our differences balanced us—his logic grounding her dreams,
                    her emotions adding warmth to his calm.
                    <br /><br />
                    And that’s how a simple meeting turned into a relationship we both wanted
                    to share with our families 🤍
                </p>
            </section>


            <motion.section
                className="countdown"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
            >
                <div className="countdown-card">
                    <div className="countdown-icon">🕰️</div>

                    <h2 className="countdown-title">The countdown begins</h2>

                    <div className="countdown-timer">
                        <div>
                            <span>{timeLeft.days}</span>
                            <small>Days</small>
                        </div>
                        <div>
                            <span>{timeLeft.hours}</span>
                            <small>Hours</small>
                        </div>
                        <div>
                            <span>{timeLeft.minutes}</span>
                            <small>Minutes</small>
                        </div>
                    </div>

                    <p className="countdown-text">
                        Guruji Thepadia & Malpani families are excited that you are able to join us in celebrating
                        what we hope will be one of the happiest days of our lives.
                    </p>
                </div>
            </motion.section>

            <section className="rsvp-cta">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    onClick={() => setRsvpOpen(true)}
                >
                
                    RSVP Now ❤️
               
                </motion.button>
            </section>

            <RSVPModal
                open={rsvpOpen}
                onClose={() => setRsvpOpen(false)}
            />

            {/* FOOTER */}
            <section className="footer">
                <p>
                    With love & blessings from both families <br />
                    Guruji & Thepadia & Malpani Parivar
                </p>
            </section>
        </motion.div>
    );
}

function Event({ title, time, location, image }) {
    return (
        <motion.div
            className="event-card-item"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
        >
            <img src={image} alt={title} className="event-image" />

            <div className="event-details">
                <h4>{title}</h4>
                <p className="event-time">{time}</p>

                <a
                    href={location}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="map-btn"
                >
                    📍 View Location
                </a>
            </div>
        </motion.div>
    );
}

