import Heading from "../shared/Heading";
import Testimonials from "./Testimonials";
import { skillGroups } from "../../data/skills";
import { mailtoHref, profile } from "../../data/profile";

const About = () => {
  return (
    <section className="section about" id="about">
      <Heading text="About" eyebrow="Who you'd be hiring" />

      <div className="about-grid">
        <div className="about-copy">
          <p>
            I&apos;m a frontend engineer who cares about the parts people
            actually feel: how quickly a page becomes usable, whether a form
            works from the keyboard, and whether the code still makes sense to
            whoever opens it next.
          </p>
          <p>
            In {profile.yearsExperience}+ years I&apos;ve gone from intern to
            team lead. At a Swiss AI startup I led five people and the frontend:
            owning the codebase, setting the review bar and mentoring the
            developers working in it. At Bime Bazar I rebuilt the website
            customers buy insurance on, and the back office its staff work in.
            Now I&apos;m building the platform that brings the company&apos;s
            internal tools together.
          </p>
          <p>
            I write up what I learn on{" "}
            <a
              href={profile.links.devto}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              dev.to
            </a>
            .
          </p>

          <div className="about-actions">
            <a
              href={mailtoHref}
              className="btn btn-primary"
              data-track="email_clicked"
              data-track-location="about"
            >
              Let&apos;s talk
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
              data-track="linkedin_opened"
              data-track-location="about"
            >
              LinkedIn<span aria-hidden="true"> ↗</span>
            </a>
          </div>
        </div>
      </div>

      <div className="skill-groups" id="skills">
        <h3 className="subheading">Stack &amp; tooling</h3>
        <div className="skill-groups-grid">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h4>{group.title}</h4>
              <ul className="chips">
                {group.items.map((item) => (
                  <li className="chip" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <Testimonials />
    </section>
  );
};

export default About;
