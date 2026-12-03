import type { ReactNode } from "react";
import ConcordanceResult from "@/components/ConcordanceResult";
import EnlargeableFigure from "@/components/EnlargeableFigure";
import PublicationList from "@/components/PublicationList";
import ThemeToggle from "@/components/ThemeToggle";
import { CV_PATH, profile, publications, underReview } from "@/content/site";

const CT_PAPER = "https://doi.org/10.1016/j.compmedimag.2025.102493";
const CXR_PAPER = "https://doi.org/10.1161/JAHA.125.048485";
const CXR_PMC = "https://pmc.ncbi.nlm.nih.gov/articles/PMC13695799/";
const BRAIN_TUMOR_PAPER = "https://doi.org/10.3390/s23042346";
const BLADE_VLM_CODE = "https://github.com/Azkarehman/wind-turbine-blade-defect-detection-vlm";
const POSE_CODE = "https://github.com/Azkarehman/GCLNet-Geometry-Conditioned-Landmark-Network";
const THESIS = "https://dcollection.snu.ac.kr/srch/srchDetail/000000190777";
const ADVISOR_LAUREN = "https://advl.ai/";
const SNU = "https://www.snu.ac.kr/";
const HSDS_LAB = "https://snuhsds.notion.site/Health-System-Data-Science-Lab-07d8299caed84983bccac94e02726f91";
const NUST = "https://nust.edu.pk/";
const HEALTHHUB = "https://healthhub.kr/";

/* Small line icons for the link pills (16px, inherit colour). */
const stroke = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};
const icons: Record<string, ReactNode> = {
  cv: (
    <svg {...stroke}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </svg>
  ),
  pubs: (
    <svg {...stroke}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z" />
      <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
    </svg>
  ),
  email: (
    <svg {...stroke}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  scholar: (
    <svg {...stroke}>
      <path d="M2 9.5 12 4l10 5.5-10 5.5z" />
      <path d="M6 12v4.2c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8V12" />
    </svg>
  ),
  github: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  linkedin: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
};

const pills = [
  { label: "CV", href: CV_PATH, icon: icons.cv },
  { label: "Publications", href: "#publications", icon: icons.pubs },
  { label: "Email", href: `mailto:${profile.email}`, icon: icons.email },
  { label: "Google Scholar", href: profile.scholar, icon: icons.scholar },
  { label: "GitHub", href: profile.github, icon: icons.github },
  { label: "LinkedIn", href: profile.linkedin, icon: icons.linkedin },
];

export default function Home() {
  return (
    <div className="home">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="page" id="top">
        <ThemeToggle />

        <header className="hero">
          <h1>{profile.name}</h1>
          <p className="position">AI Research Engineer · Advisor Lauren, Seoul</p>

          <div className="intro">
            <div>
              <p>{profile.lede}</p>
              <p>
                I am an AI Research Engineer at <a href={ADVISOR_LAUREN}>Advisor Lauren</a>,
                an AI company in Seoul, where I build vision models for drone-based
                inspection of wind turbine blades. I received my M.S. in Biomedical
                Science from <a href={SNU}>Seoul National University</a> in 2025, advised by
                Sang Min Park in the <a href={HSDS_LAB}>Health System Data Science Lab</a>,
                and my B.S. in Electrical Engineering from <a href={NUST}>NUST</a> in 2020.
                Before graduate school, I developed medical imaging models at{" "}
                <a href={HEALTHHUB}>HealthHub</a>.
              </p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="portrait"
              src="/images/profile.jpg"
              width={720}
              height={996}
              alt="Portrait of Azka Rehman"
            />
          </div>

          <p className="callout">
            <strong>New paper:</strong> our comparison of foundation models for
            detecting carotid atherosclerosis from chest radiographs is published in the{" "}
            <a href={CXR_PAPER}>Journal of the American Heart Association</a> (2026).
          </p>

          <nav aria-label="Primary">
            <ul className="pills">
              {pills.map((pill) => (
                <li key={pill.label}>
                  <a className="pill" href={pill.href}>
                    {pill.icon}
                    {pill.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <main id="main">
          {/* ---------------------------------------------------------- */}
          <section className="section" id="research" aria-labelledby="research-title">
            <h2 id="research-title">Research</h2>
            <p>
              Medical images are acquired to answer one clinical question, yet they can
              carry information about others. At Seoul National University I asked whether
              an abdominal CT scan acquired for another clinical purpose could improve
              estimates of a patient&rsquo;s future cardiovascular risk, and whether a
              routine chest radiograph could identify signs associated with carotid
              atherosclerosis when the reference diagnosis came from carotid ultrasound.
              In both studies the target is only indirectly visible in the image, and each
              study tested whether the model&rsquo;s score added information to the
              Framingham Risk Score, a standard clinical estimate of cardiovascular risk.
            </p>

            <h3 className="subhead">What I want to investigate next</h3>
            <p>
              I want to understand what visual foundation models learn when the feature we
              care about is only indirectly visible. In my chest radiograph research, two
              ways of adapting the same model produced nearly identical detection accuracy,
              yet their activation maps highlighted anatomy differently. That leaves a
              question I want to pursue: how can we tell which image features a model will
              continue to use reliably when the hospital, scanner, or patient population
              changes? I want to develop ways to test those features directly and use what
              we learn to adapt models when labeled data are scarce.
            </p>
          </section>

          {/* ---------------------------------------------------------- */}
          <section className="section" id="studies" aria-labelledby="studies-title">
            <h2 id="studies-title">Featured Studies</h2>

            <article className="study" aria-labelledby="study-ct">
              <h3 id="study-ct">Can an abdominal CT scan improve cardiovascular risk prediction?</h3>
              <p className="study-meta">
                First author · Computerized Medical Imaging and Graphics, 2025
              </p>
              <p>
                <strong>Question.</strong> For my master&rsquo;s thesis, I asked whether an
                abdominal CT scan acquired for another clinical purpose could improve
                estimates of a patient&rsquo;s future cardiovascular risk. The challenge was
                to learn a risk signal from the scan and to evaluate what it added to
                information clinicians already had.
              </p>
              <p>
                <strong>My contribution.</strong> I developed a deep survival model that
                generates a cardiovascular risk score (the DL-CVDi score) from six axial
                slices of an abdominal CT, and evaluated it in 1,732 health-screening
                participants without prior cardiovascular disease who were not used to train
                the model.
              </p>
              <p>
                <strong>Result.</strong> Adding the CT-derived score to the Framingham Risk
                Score raised the C-index from 0.697 to 0.742. The C-index is the probability
                that, of two participants, the one who had a cardiovascular event first was
                given the higher risk score; 0.5 is chance. The 95% confidence interval for
                the improvement, &minus;0.018 to 0.108, includes zero, so the gain is not
                statistically significant in this cohort.
              </p>

              <ConcordanceResult
                rows={[
                  { model: "Framingham Risk Score", value: 0.697 },
                  {
                    model: "Framingham Risk Score + abdominal CT score",
                    value: 0.742,
                    highlight: true,
                  },
                ]}
                difference="Difference +0.045 (95% CI −0.018 to 0.108). Validation cohort: 1,732 participants, 49 cardiovascular events, none used for training."
                caption="Adding the abdominal CT risk score increased concordance from 0.697 to 0.742."
                credit="Data from Rehman et al., 2025."
              />

              <p className="study-next">
                An open question is whether that improvement holds in populations with
                different disease burdens and imaging protocols.
              </p>
              <ul className="study-links" aria-label="Links for the abdominal CT study">
                <li>
                  <a href={CT_PAPER}>Read the paper</a>
                </li>
              </ul>
            </article>

            <article className="study" aria-labelledby="study-cxr">
              <h3 id="study-cxr">What can a chest radiograph reveal about carotid atherosclerosis?</h3>
              <p className="study-meta">
                Co-first author · Journal of the American Heart Association, 2026
              </p>
              <p>
                <strong>Question.</strong> I asked whether a foundation model could use a
                routine chest radiograph to identify signs associated with carotid
                atherosclerosis, and whether its score also carried information about
                cardiovascular mortality. The challenge was that the reference diagnosis came
                from carotid ultrasound, while the model had access only to the chest image.
              </p>
              <p>
                <strong>My contribution.</strong> Working with my co-first author, Jaewon
                Kim, and our collaborators, I compared four foundation models (Rad-DINO,
                DINOv2, OpenCLIP, and CheXagent) under three adaptation strategies (linear
                probing, selective fine-tuning, and low-rank adaptation) using data from
                5,785 participants. We then evaluated the selected model&rsquo;s score
                (Rad-DINO with low-rank adaptation) in a separate cohort of 32,524
                participants from the same health-screening center.
              </p>
              <p>
                <strong>Result.</strong> Rad-DINO reached an AUC of 0.74 with both selective
                fine-tuning and low-rank adaptation (LoRA), where 0.5 is chance. In the
                separate cohort, higher scores were associated with cardiovascular death
                after adjustment for the Framingham Risk Score: participants in the highest
                third of scores had a hazard ratio of 9.36 (95% CI 3.35&ndash;26.15) relative
                to the lowest third, based on 57 deaths.
              </p>

              <EnlargeableFigure
                src="/figures/jaha-2026-figure-5.jpg"
                width={1947}
                height={1138}
                label="Figure 5"
                alt="An original chest radiograph at top left, followed by twelve Grad-CAM heat maps of the same radiograph in groups of three: Rad-DINO and OpenCLIP in the middle row, DINOv2 and CheXagent in the bottom row. Within each group the maps are for linear, selective, and LoRA fine-tuning."
                caption="One chest radiograph, four foundation models, and three adaptation strategies. The Grad-CAM maps show how the image regions highlighted by each model change with fine-tuning."
                readingNote="Each model name sits above its three maps (linear, selective, and LoRA fine-tuning). Compare the three maps for a single model before comparing across models: Rad-DINO, for example, reached an AUC of 0.74 with both selective fine-tuning and LoRA, yet the two maps highlight different anatomy."
                credit={
                  <>
                    Figure 5 from Rehman, Kim, et al.,{" "}
                    <a href={CXR_PAPER}>Journal of the American Heart Association, 2026</a>.
                    &copy; 2026 The Author(s).{" "}
                    <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">CC BY-NC-ND 4.0</a>;
                    reproduced without modification.
                  </>
                }
              />

              <p className="study-next">
                A question I would investigate next is whether models with similar accuracy
                rely on the same anatomical features and whether those features remain
                informative at another hospital.
              </p>
              <ul className="study-links" aria-label="Links for the chest radiograph study">
                <li>
                  <a href={CXR_PAPER}>Read the paper</a>
                </li>
                <li>
                  <a href={CXR_PMC}>Full text and figures (PMC)</a>
                </li>
              </ul>
            </article>
          </section>

          {/* ---------------------------------------------------------- */}
          <section className="section" id="projects" aria-labelledby="projects-title">
            <h2 id="projects-title">Selected Engineering and Research Projects</h2>

            <div className="project">
              <h3>Medical imaging models for clinical software</h3>
              <p className="where">HealthHub Inc., Seoul · 2021–2023</p>
              <p className="summary">
                I developed and deployed deep learning models across CT, MRI, X-ray,
                ultrasound, and cone-beam CT, including models that segment lung nodules,
                brain tumors, mandibular canals, and thyroid nodules. I integrated models into
                HealthHub&rsquo;s DICOMLINK imaging platform and co-authored peer-reviewed
                papers from this work, including a{" "}
                <a href={BRAIN_TUMOR_PAPER}>first-author study on brain tumor segmentation</a>.
              </p>
            </div>

            <div className="project">
              <h3>Wind turbine blade exterior inspection with SAM 3.1</h3>
              <p className="where">Advisor Lauren, Seoul · 2026</p>
              <p className="summary">
                I developed a product that detects and outlines surface defects in drone
                imagery of wind turbine blades. I fine-tuned SAM 3.1, tested how language and
                inspection metadata affected segmentation, and integrated the model into the
                production inspection system. On held-out images, the system achieved 85%
                recall and 79% precision.
              </p>
              <p className="project-links">
                <a href={BLADE_VLM_CODE}>Code and notes for the language and metadata experiments</a>
              </p>
            </div>

            <div className="project">
              <h3>Wind turbine blade interior inspection with DINOv3 features</h3>
              <p className="where">Advisor Lauren, Seoul · 2026</p>
              <p className="summary">
                A separate inspection product for images and video captured by drones inside
                turbine blades. I combined features from the DINOv3 vision foundation model
                with anomaly detection techniques to flag potential defects in the interior
                footage.
              </p>
            </div>

            <div className="project">
              <h3>
                Synthetic data for drone 6D pose estimation
                <span className="status">Manuscript under review</span>
              </h3>
              <p className="where">Advisor Lauren, Seoul · 2026</p>
              <p className="summary">
                I built simulations in NVIDIA Isaac Sim and applied domain randomization to
                generate a synthetic dataset for estimating a drone camera&rsquo;s 3D position
                and orientation relative to a landing target on a ship. I used that dataset
                for research on 6D pose estimation.
              </p>
              <p className="project-links">
                <a href={POSE_CODE}>Code for the pose estimation study</a>
              </p>
            </div>
          </section>

          {/* ---------------------------------------------------------- */}
          <section className="section" id="publications" aria-labelledby="publications-title">
            <h2 id="publications-title">Publications</h2>
            <PublicationList published={publications} underReview={underReview} />
          </section>

          {/* ---------------------------------------------------------- */}
          <section className="section" id="background" aria-labelledby="background-title">
            <h2 id="background-title">Background</h2>
            <ul className="list">
              <li>
                <strong>2026–present:</strong> AI Research Engineer,{" "}
                <a href={ADVISOR_LAUREN}>Advisor Lauren</a>, Seoul
              </li>
              <li>
                <strong>2023–2025:</strong> M.S. in Biomedical Science, Seoul National
                University. Thesis:{" "}
                <a href={THESIS}>
                  AI-Driven Opportunistic Screening for Cardiovascular Disease Risk Using
                  Abdominal CT Scans
                </a>
                . Advisor: Sang Min Park.
              </li>
              <li>
                <strong>2021–2023:</strong> AI Research Engineer, HealthHub Inc., Seoul
              </li>
              <li>
                <strong>2016–2020:</strong> B.S. in Electrical Engineering, National
                University of Sciences and Technology (NUST), Islamabad
              </li>
            </ul>
            <p className="pub-note">
              Full details in my <a href={CV_PATH}>CV (PDF)</a>.
            </p>
          </section>
        </main>

        <footer className="site-footer">
          <span>© 2026 Azka Rehman</span>
          <span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a> · Updated December 2026
          </span>
        </footer>
      </div>
    </div>
  );
}
