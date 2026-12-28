import Image from "next/image";
import { jobs } from "../../data/jobs";
import { quotesByJob } from "../../data/testimonials";
import Heading from "../shared/Heading";
import Reveal from "../shared/Reveal";

const Jobs = () => {
  return (
    <section className="section jobs" id="experience">
      <Heading
        text="Experience"
        eyebrow="Where I've worked"
        lead="What I built, and what changed because of it."
      />

      {/* Staggered, but capped at the fourth row: past that the last entry would
          sit still long enough for the section to look broken. */}
      <ol className="timeline">
        {jobs.map((job, index) => {
          const quote = quotesByJob.get(job.id);

          return (
            <Reveal
              as="li"
              delay={Math.min(index, 3) * 80}
              className="timeline-item"
              key={job.id}
            >
              <div
                className={`timeline-marker${
                  job.companyLogo.bleed ? " timeline-marker--bleed" : ""
                }`}
                aria-hidden="true"
              >
                <Image
                  width={job.companyLogo.width}
                  height={job.companyLogo.height}
                  src={job.companyLogo.url}
                  alt=""
                />
              </div>

              <div className="timeline-body">
                <div className="timeline-head">
                  <h3 className="timeline-title">
                    {job.title}
                    {job.badge && <span className="badge">{job.badge}</span>}
                  </h3>
                  <p className="timeline-date">
                    {job.duration.from} — {job.duration.to}
                  </p>
                </div>

                <p className="timeline-company">
                  {job.url ? (
                    <a href={job.url} target="_blank" rel="noreferrer">
                      {job.company}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  ) : (
                    job.company
                  )}{" "}
                  · {job.location}
                </p>

                {job.about && <p className="timeline-about">{job.about}</p>}

                <ul className="timeline-highlights">
                  {job.highlights.map(({ label, text }) => (
                    <li key={text}>
                      {label && <strong>{label}. </strong>}
                      {text}
                    </li>
                  ))}
                </ul>

                <ul className="chips" aria-label={`${job.company} tech stack`}>
                  {job.stack.map((tech) => (
                    <li className="chip" key={tech}>
                      {tech}
                    </li>
                  ))}
                </ul>

                {/* A recommendation pinned to this role, next to the claims it
                    confirms; the full text is in the carousel under About. */}
                {quote && (
                  <figure className="timeline-quote">
                    <blockquote>
                      <p>“{quote.excerpt}”</p>
                    </blockquote>
                    <figcaption>
                      <Image
                        src={quote.avatar}
                        width={28}
                        height={28}
                        alt=""
                        sizes="28px"
                      />
                      <span>
                        <span className="timeline-quote-name">{quote.name}</span>
                        , {quote.role}
                      </span>
                    </figcaption>
                  </figure>
                )}
              </div>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
};

export default Jobs;
