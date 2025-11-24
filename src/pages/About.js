// La ligne d'import de react-helmet-async a été supprimée

const About = () => {
  return (
    <div className="about-page">
      {/* La partie Helmet a été supprimée */}
      
      <div className="container">
        <div className="about-header">
          <h1>À propos de la Coopérative Timoulay</h1>
          <p className="subtitle">Engagée pour la qualité, la tradition et l'émancipation des femmes.</p>
        </div>

        <div className="about-content">
          <div className="about-story">
            <div className="story-text">
              <h2>Notre Histoire</h2>
              <p>
                Née dans la région de Guelmim, au cœur du Maroc, la Coopérative Timoulay est bien plus qu'une simple entreprise. C'est une histoire de passion, de tradition et de solidarité féminine. Fondée par un groupe de femmes locales, notre coopérative a pour mission de partager les trésors de notre terre : l'huile d'argan et l'Amlou, produits artisanaux par excellence.
              </p>
              <p>
                Chaque pot que nous produisons est le fruit d'un savoir-faire transmis de génération en génération. Nous veillons à ce que nos méthodes restent authentiques, tout en répondant aux normes de qualité les plus strictes.
              </p>
            </div>
            <div className="story-image">
              <img src="/images/loogo.jpg" alt="L'équipe de la Coopérative Timoulay" />
            </div>
          </div>

          <div className="about-values">
            <h2>Nos Valeurs</h2>
            <div className="values-grid">
              <div className="value-item">
                <div className="value-icon">🌿</div>
                <h3>Produits 100% Naturels</h3>
                <p>Nous utilisons uniquement des ingrédients naturels, sans additifs ni conservateurs.</p>
              </div>
              <div className="value-item">
                <div className="value-icon">🤝</div>
                <h3>Commerce Équitable</h3>
                <p>Nous assurons une répartition juste des revenus pour toutes les membres de la coopérative.</p>
              </div>
              <div className="value-item">
                <div className="value-icon">👩‍🌾</div>
                <h3>Autonomisation des Femmes</h3>
                <p>Nous offrons des opportunités économiques aux femmes de notre région, favorisant leur indépendance.</p>
              </div>
              <div className="value-item">
                <div className="value-icon">🏺</div>
                <h3>Savoir-Faire Traditionnel</h3>
                <p>Nous préservons les techniques de fabrication artisanales qui font la renommée de nos produits.</p>
              </div>
            </div>
          </div>

          <div className="about-commitment">
            <h2>Notre Engagement</h2>
            <p>
              En choisissant les produits de la Coopérative Timoulay, vous ne faites pas qu'acheter de l'huile d'argan ou de l'Amlou. Vous soutenez un projet, vous participez à l'émancipation des femmes et vous contribuez à la préservation d'un patrimoine culturel riche. Nous nous engageons à vous offrir des produits d'une qualité exceptionnelle, tout en ayant un impact positif sur notre communauté.
            </p>
            <p>
              Merci de faire confiance à la Coopérative Timoulay.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;