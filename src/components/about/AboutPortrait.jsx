import ResponsiveImage from "../ui/ResponsiveImage";
import StatusPill from "../ui/StatusPill";
import { profile } from "../../data/profile";
import "./AboutPortrait.css";

function AboutPortrait() {
  return (
    <figure className="about-portrait">
      {/* One photo per theme, swapped in CSS via html[data-theme] so there is
          no flash on load. Dark is the default theme, so it loads eagerly;
          the hidden light photo stays lazy and is not fetched in dark mode. */}
      <div className="about-portrait__frame">
        <div className="about-portrait__photo about-portrait__photo--dark">
          <ResponsiveImage
            className="about-portrait__image"
            src="/images/profile-photo.png"
            alt={`Portrait of ${profile.name}`}
            sizes="(min-width: 1024px) 400px, 112px"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="about-portrait__photo about-portrait__photo--light">
          <ResponsiveImage
            className="about-portrait__image"
            src="/images/profile-photo-light.png"
            alt={`Portrait of ${profile.name}`}
            sizes="(min-width: 1024px) 400px, 112px"
            loading="lazy"
          />
        </div>
      </div>
      <figcaption className="about-portrait__caption">
        <span>Software Development · AI · Data</span>
        <ul aria-label="Availability">
          <li>
            <StatusPill>{profile.availability.employment}</StatusPill>
          </li>
          <li>
            <StatusPill tone="signal">{profile.availability.freelance}</StatusPill>
          </li>
        </ul>
      </figcaption>
    </figure>
  );
}

export default AboutPortrait;
