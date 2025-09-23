// src/components/CombinedServices.jsx
import './CombinedServices.css';
import PropImage from '../assets/PropImage.png'; // Correct path to your image


const CombinedServices = () => {
  return (
    <section id="services" className="combined-services">
      {/* Brand Stragey Section */}
      <div className="brand-stragey-section">
        <h2 className="section-title">BRAND STRAGEY</h2>
        <h3 className="project-name">Amika Haircare</h3>
        <img src={PropImage} alt="Amika Haircare Project" className="project-image" />
      </div>

      {/* Work Focuses Section */}
      <div className="work-focuses-section">
        <h2 className="section-title">Work Focuses</h2>
        <div className="work-items-container">
          <div className="work-item">
            <h3>Social Media Management</h3>
            <p>Manage social pages and community engagement</p>
          </div>
          <div className="work-item">
            <h3>Content Creation</h3>
            <p>Create authentic and creative content pieces for your socials</p>
          </div>
          <div className="work-item">
            <h3>Branding</h3>
            <p>Build or recreate branding for your business</p>
          </div>
          <div className="work-item">
            <h3>Campaign Management</h3>
            <p>Marketing or influencer campaigns from start to finish</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CombinedServices;