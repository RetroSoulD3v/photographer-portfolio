import Header from "./components/Header"
import "./App.css"

import portrait from "./assets/portrait.jpg"
import wedding from "./assets/wedding.jpg"
import travel from "./assets/travel.jpg"
import nature from "./assets/nature.jpg"
import lifestyle from "./assets/lifestyle.jpg"
import event from "./assets/event.jpg"

function App() {
  return (
    <div>
      <Header />

      <section className="hero" id="accueil">
        <h2>Capturez des Moments Inoubliables</h2>
        <p>
          Photographe professionnelle basée en France. Spécialisée dans les portraits,
          les mariages, les voyages et la photographie lifestyle. Créons ensemble
          des souvenirs qui dureront toute une vie.
        </p>
        <button>Voir le Portfolio</button>
      </section>

      <section className="about" id="apropos">
        <h2>À Propos de Moi</h2>
        <p>
          Bonjour, je m'appelle Léonie et je suis photographe passionnée.
          J'aime capturer des émotions authentiques et des moments uniques.
          Mon objectif est de raconter des histoires à travers la photographie
          et de créer des souvenirs inoubliables pour mes clients.
        </p>
      </section>

      <section className="gallery" id="galerie">
        <h2>Galerie Portfolio</h2>

        <div className="gallery-grid">
          <div className="gallery-card"><img src={portrait} alt="Portraits" /><h3>Portraits</h3></div>
          <div className="gallery-card"><img src={wedding} alt="Mariages" /><h3>Mariages</h3></div>
          <div className="gallery-card"><img src={travel} alt="Voyages" /><h3>Voyages</h3></div>
          <div className="gallery-card"><img src={nature} alt="Nature" /><h3>Nature</h3></div>
          <div className="gallery-card"><img src={lifestyle} alt="Lifestyle" /><h3>Lifestyle</h3></div>
          <div className="gallery-card"><img src={event} alt="Événements" /><h3>Événements</h3></div>
        </div>
      </section>

      <section className="testimonials">
        <h2>Avis Clients</h2>

        <div className="testimonial-grid">
          <div className="testimonial-card"><p>★★★★★</p><h3>Expérience incroyable !</h3><span>— Camille</span></div>
          <div className="testimonial-card"><p>★★★★★</p><h3>Des photos magnifiques et naturelles.</h3><span>— Sophie</span></div>
          <div className="testimonial-card"><p>★★★★★</p><h3>Professionnelle, douce et très créative.</h3><span>— Léa</span></div>
        </div>
      </section>

      <section className="contact" id="contact">
        <h2>Contactez-Moi</h2>
        <p>
          Vous souhaitez réserver une séance photo ou discuter d'un projet ?
          Contactez-moi dès aujourd'hui.
        </p>

        <form>
          <input type="text" placeholder="Votre Nom" />
          <input type="email" placeholder="Votre Email" />
          <textarea placeholder="Votre Message"></textarea>
          <button type="submit">Envoyer</button>
        </form>
      </section>

      <footer className="footer">
        <h3>RetroSoulDev Photography</h3>
        <p>📍 Toulouse, France</p>
        <p>📧 contact@retrosouldev.com</p>
        <p>📱 +33 6 12 34 56 78</p>
        <p className="copyright">© 2026 RetroSoulDev Photography. Tous droits réservés.</p>
      </footer>
    </div>
  )
}

export default App