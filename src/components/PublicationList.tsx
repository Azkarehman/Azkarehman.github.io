import { Fragment } from "react";
import type { Publication } from "@/content/site";

function Authors({ pub }: { pub: Publication }) {
  return (
    <p className="pub-authors">
      {pub.authors.map((author, i) => (
        <Fragment key={`${author.name}-${i}`}>
          {i > 0 ? ", " : null}
          {author.self ? (
            <span className="me">{author.name}</span>
          ) : (
            author.name
          )}
          {author.equal ? (
            <>
              <sup aria-hidden="true">*</sup>
              <span className="visually-hidden"> (equal contribution)</span>
            </>
          ) : null}
        </Fragment>
      ))}
    </p>
  );
}

function Entry({ pub }: { pub: Publication }) {
  return (
    <li className="pub">
      <span className="pub-year">
        {pub.status === "under-review" ? "—" : pub.year}
      </span>
      <div>
        <p className="pub-title">{pub.title}</p>
        <Authors pub={pub} />
        <p className="pub-venue">
          {pub.status === "under-review" ? (
            <span className="status">Under review</span>
          ) : (
            <>
              <i>{pub.venue}</i>
              {pub.details ? `, ${pub.details}` : null}
            </>
          )}
          {pub.role ? (
            <>
              {" "}
              <span className="status">{pub.role}</span>
            </>
          ) : null}
        </p>
        {pub.links.length > 0 ? (
          <ul className="pub-links" aria-label="Links">
            {pub.links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </li>
  );
}

export default function PublicationList({
  published,
  underReview,
}: {
  published: Publication[];
  underReview: Publication[];
}) {
  const hasEqual = [...published, ...underReview].some((p) =>
    p.authors.some((a) => a.equal),
  );
  return (
    <>
      <div className="pub-group">
        <h3 className="label">Peer-reviewed</h3>
        <ol className="pub-list">
          {published.map((pub) => (
            <Entry key={pub.title} pub={pub} />
          ))}
        </ol>
      </div>
      {underReview.length > 0 ? (
        <div className="pub-group">
          <h3 className="label">Under review</h3>
          <ol className="pub-list">
            {underReview.map((pub) => (
              <Entry key={pub.title} pub={pub} />
            ))}
          </ol>
        </div>
      ) : null}
      {hasEqual ? (
        <p className="pub-note">* Equal contribution.</p>
      ) : null}
    </>
  );
}
