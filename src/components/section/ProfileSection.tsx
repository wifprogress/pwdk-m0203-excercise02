import React from "react";

export default function ProfileSection() {
  return (
    <section id="profile" className="profile-section">
      <div className="profile-container">
        {/* Layout untuk header */}
        <div className="profile-header">
          <h2 className="section-heading">PROFILE</h2>
          <p className="section-subtitle">
            I&apos;m a former wrestler, and professional actor.
          </p>
        </div>

        {/* Layout untuk profile grid - gunakan grid */}
        {/* about me
        foto
        detail */}
        <div className="profile-desc">
          <div className="profile-about">
            <h2>About me</h2>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Qui
              molestiae, doloremque sequi consequuntur laudantium quaerat sint.
              Architecto, cupiditate nam perferendis alias voluptatum in nobis
              laborum aperiam. Facilis reiciendis iste rerum?
            </p>
          </div>
          <div className="profile-picture">
            <img
              src=".\src\assets\johncena.png"
              alt="Foto John Cena."
              className="hero-image"
              style={{ maxHeight: "200px" }}
            />
          </div>
          <div className="profile-details">
            <h2>Details</h2>
            <h4>Name:</h4>
            <p>John Cena</p>
            <h4>Age:</h4>
            <p>49 years</p>
            <h4>Location</h4>
            <p>Land O' Lakes, Florida</p>
          </div>
        </div>
      </div>
    </section>
  );
}
