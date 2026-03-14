import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function RSVPModal({ open, onClose }) {

    const [step, setStep] = useState(1);

    const [form, setForm] = useState({
        name: "",
        phone: "",
        attending: "",
        arrival: "",
        departure: "",
        travelMode: "",
        guests: "",
        events: []
    });

    const update = (key, value) => {
        setForm({ ...form, [key]: value });
    };

    const toggleEvent = (event) => {
        if (form.events.includes(event)) {
            update("events", form.events.filter(e => e !== event));
        } else {
            update("events", [...form.events, event]);
        }
    };

   const submit = () => {

    const message = `Wedding RSVP 💍

Name: ${form.name}
Phone: ${form.phone}
Attending: ${form.attending}

Arrival Date: ${form.arrival}
Departure Date: ${form.departure}
Travel Mode: ${form.travelMode}
Guests: ${form.guests}

Events: ${form.events.join(", ")}`;

    const phoneNumber = "6260048178"; // ← your WhatsApp number

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

    onClose();
};

    return (
        <AnimatePresence>
            {open && (
                <motion.div className="rsvp-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >

                    <motion.div
                        className="rsvp-modal"
                        initial={{ scale: 0.8, y: 40 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.8, y: 40 }}
                    >

                        <div className="progress">
                            Step {step} / 4
                        </div>

                        {step === 1 && (
                            <>
                                <h3>Will you attend?</h3>

                                <button onClick={() => { update("attending", "Yes"); setStep(2); }}>
                                    Yes ❤️
                                </button>

                                <button onClick={() => { update("attending", "No"); setStep(4); }}>
                                    Sorry 😔
                                </button>
                            </>
                        )}

                        {step === 2 && (
                            <>
                                <h3>Your Travel Plan</h3>

                                <input placeholder="Full Name"
                                    onChange={(e) => update("name", e.target.value)}
                                />

                                <input placeholder="Phone"
                                    onChange={(e) => update("phone", e.target.value)}
                                />

                                <label>Arrival</label>
                                <input type="date"
                                    onChange={(e) => update("arrival", e.target.value)}
                                />

                                <label>Departure</label>
                                <input type="date"
                                    onChange={(e) => update("departure", e.target.value)}
                                />

                                <select onChange={(e) => update("travelMode", e.target.value)}>
                                    <option>Mode of Travel</option>
                                    <option>Car</option>
                                    <option>Train</option>
                                    <option>Flight</option>
                                    <option>Bus</option>
                                </select>

                                <input type="number"
                                    placeholder="Number of Guests"
                                    onChange={(e) => update("guests", e.target.value)}
                                />

                                <button onClick={() => setStep(3)}>Next →</button>
                            </>
                        )}

                        {step === 3 && (
                            <>
                                <h3>Select Events</h3>

                                {["Mehndi","Haldi","Sangeet","Reception"].map(e => (
                                    <label key={e}>
                                        <input
                                            type="checkbox"
                                            onChange={() => toggleEvent(e)}
                                        />
                                        {e}
                                    </label>
                                ))}

                                <button onClick={() => setStep(4)}>Next →</button>
                            </>
                        )}

                        {step === 4 && (
                            <>
                                <h3>Thank You 🤍</h3>
                                <button onClick={submit}>Submit RSVP</button>
                            </>
                        )}

                        <span className="close" onClick={onClose}>×</span>

                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}