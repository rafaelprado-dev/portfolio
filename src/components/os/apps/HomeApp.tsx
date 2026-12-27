import { profile, profileSpecialties } from "@/content/profile";
import { portfolioSource } from "@/content/projects";

export function HomeApp() {
  return (
    <section
      className="app-screen home-app"
      aria-labelledby="home-profile-title"
    >
      <div className="home-app__header">
        <p className="app-kicker">PERFIL CARREGADO</p>
        <a
          className="app-source-link"
          href={portfolioSource.href}
          rel="noreferrer noopener"
          target="_blank"
        >
          {portfolioSource.label}
        </a>
      </div>
      <h1 className="home-app__name" id="home-profile-title">
        {profile.name}
      </h1>
      <p className="home-app__role">{profile.role}</p>
      <p>{profile.headline}</p>
      <section
        className="home-app__notice"
        aria-labelledby="home-specialties-title"
      >
        <h2 id="home-specialties-title">Especialidades</h2>
        <ul>
          {profileSpecialties.map((specialty) => (
            <li key={specialty}>{specialty}</li>
          ))}
        </ul>
      </section>
    </section>
  );
}
