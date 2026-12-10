import { useState } from "react";

export default function Contact(){
    const [formData, setFormData]= useState({
        name:"",
        email:"",
        message:"",
    });
    const [sent, setSent]= useState(false);
    
    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
        setFormData({ name: "", email: "", message: ""});
    };
    
    return(
        <main className="page">
            <h1>Contact Us</h1>
            
            <form className="contact-form" onSubmit={handleSubmit}>
                <label htmlFor="name">Name</label>
                <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                />
                
                <label htmlFor="email">Email</label>
                <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                />
                
                <label htmlFor="message">Message</label>
                <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                ></textarea>

                <button type="submit">Send Message</button>
            </form>

            {sent && <p className="success">Thank you! 
                Your message was sent.</p>}
        </main>
    );
}