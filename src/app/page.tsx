import ConcordanceResult from "@/components/ConcordanceResult";
import EnlargeableFigure from "@/components/EnlargeableFigure";
import PublicationList from "@/components/PublicationList";
import { CV_PATH, profile, publications, underReview } from "@/content/site";

const CT_PAPER = "https://doi.org/10.1016/j.compmedimag.2025.102493";
const CXR_PAPER = "https://doi.org/10.1161/JAHA.125.048485";
const CXR_PMC = "https://pmc.ncbi.nlm.nih.gov/articles/PMC13695799/";
const BRAIN_TUMOR_PAPER = "https://doi.org/10.3390/s23042346";
const BLADE_VLM_CODE = "https://github.com/Azkarehman/wind-turbine-blade-defect-detection-vlm";
const POSE_CODE = "https://github.com/Azkarehman/GCLNet-Geometry-Conditioned-Landmark-Network";
const THESIS = "https://dcollection.snu.ac.kr/srch/srchDetail/000000190777";
const ADVISOR_LAUREN = "https://advl.ai/";

export default function Home() {
  return (
    <div className="home" id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="masthead wrap">
        <div className="masthead-grid">
          <div>
            <h1>{profile.name}</h1>
            <p className="lede">{profile.lede}</p>
            <p className="role">{profile.role}</p>
            <nav aria-label="Primary">
              <ul className="actions">
                <li>
                  <a href={CV_PATH}>CV (PDF)</a>
                </li>
                <li>
                  <a href="#publications">Publications</a>
                </li>
                <li>
                  <a href="#projects">Projects</a>
                </li>
                <li>
                  <a href={`mailto:${profile.email}`}>Email</a>
                </li>
                <li>
                  <a href={profile.scholar}>Google Scholar</a>
                </li>
                <li>
                  <a href={profile.github}>GitHub</a>
                </li>
              </ul>
            </nav>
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
      </header>

      <main id="main">
        {/* ---------------------------------------------------------- */}
        <section className="section" id="research" aria-labelledby="research-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="research-title">Research</h2>
            </div>
            <div className="prose-block">
              <p>
                Medical images are acquired to answer one clinical question, yet they
                can carry information about others. At Seoul National University I
                asked whether an abdominal CT scan acquired for another clinical purpose
                could improve estimates of a patient&rsquo;s future cardiovascular risk,
                and whether a routine chest radiograph could identify signs associated
                with carotid atherosclerosis when the reference diagnosis came from
                carotid ultrasound. In both studies the target is only indirectly visible
                in the image, and each study tested whether the model&rsquo;s score added
                information to the Framingham Risk Score, a standard clinical estimate of
                cardiovascular risk.
              </p>
              <p>
                In industry, I have built imaging models for production systems: medical
                imaging models at HealthHub (2021&ndash;2023) and drone-based inspection
                models for wind turbine blades at Advisor Lauren (since 2026).
              </p>
            </div>

            <h3 className="subhead">What I want to investigate next</h3>
            <div className="prose-block">
              <p>
                I want to understand what visual foundation models learn when the
                feature we care about is only indirectly visible. In my chest radiograph
                research, two ways of adapting the same model produced nearly identical
                detection accuracy, yet their activation maps highlighted anatomy
                differently. That leaves a question I want to pursue: how can we tell
                which image features a model will continue to use reliably when the
                hospital, scanner, or patient population changes? I want to develop ways
                to test those features directly and use what we learn to adapt models
                when labeled data are scarce.
              </p>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- */}
        <section className="section" id="studies" aria-labelledby="studies-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="studies-title">Featured studies</h2>
            </div>
          </div>

          <article className="study" aria-labelledby="study-ct">
            <div className="wrap">
              <p className="study-meta label">
                First author · Computerized Medical Imaging and Graphics, 2025
              </p>
              <h3 id="study-ct">Can an abdominal CT scan improve cardiovascular risk prediction?</h3>
              <dl className="study-points">
                <div>
                  <dt>Question</dt>
                  <dd>
                    For my master&rsquo;s thesis, I asked whether an abdominal CT scan
                    acquired for another clinical purpose could improve estimates of a
                    patient&rsquo;s future cardiovascular risk. The challenge was to learn
                    a risk signal from the scan and to evaluate what it added to
                    information clinicians already had.
                  </dd>
                </div>
                <div>
                  <dt>My contribution</dt>
                  <dd>
                    I developed a deep survival model that generates a cardiovascular risk
                    score (the DL-CVDi score) from six axial slices of an abdominal CT, and
                    evaluated it in 1,732 health-screening participants without prior
                    cardiovascular disease who were not used to train the model.
                  </dd>
                </div>
                <div>
                  <dt>Result</dt>
                  <dd>
                    Adding the CT-derived score to the Framingham Risk Score raised the
                    C-index from 0.697 to 0.742. The C-index is the probability that, of
                    two participants, the one who had a cardiovascular event first was
                    given the higher risk score; 0.5 is chance. The 95% confidence
                    interval for the improvement, &minus;0.018 to 0.108, includes zero, so
                    the gain is not statistically significant in this cohort.
                  </dd>
                </div>
              </dl>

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
            </div>
          </article>

          <article className="study" aria-labelledby="study-cxr">
            <div className="wrap">
              <p className="study-meta label">
                Co-first author · Journal of the American Heart Association, 2026
              </p>
              <h3 id="study-cxr">What can a chest radiograph reveal about carotid atherosclerosis?</h3>
              <dl className="study-points">
                <div>
                  <dt>Question</dt>
                  <dd>
                    I asked whether a foundation model could use a routine chest
                    radiograph to identify signs associated with carotid atherosclerosis,
                    and whether its score also carried information about cardiovascular
                    mortality. The challenge was that the reference diagnosis came from
                    carotid ultrasound, while the model had access only to the chest image.
                  </dd>
                </div>
                <div>
                  <dt>My contribution</dt>
                  <dd>
                    Working with my co-first author, Jaewon Kim, and our collaborators, I
                    compared four foundation models (Rad-DINO, DINOv2, OpenCLIP, and
                    CheXagent) under three adaptation strategies (linear probing, selective
                    fine-tuning, and low-rank adaptation) using data from 5,785
                    participants. We then evaluated the selected model&rsquo;s score
                    (Rad-DINO with low-rank adaptation) in a separate cohort of 32,524
                    participants from the same health-screening center.
                  </dd>
                </div>
                <div>
                  <dt>Result</dt>
                  <dd>
                    Rad-DINO reached an AUC of 0.74 with both selective fine-tuning and
                    low-rank adaptation (LoRA), where 0.5 is chance. In the separate
                    cohort, higher scores were associated with cardiovascular death after
                    adjustment for the Framingham Risk Score: participants in the highest
                    third of scores had a hazard ratio of 9.36 (95% CI 3.35&ndash;26.15)
                    relative to the lowest third, based on 57 deaths.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="wrap-wide">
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
            </div>

            <div className="wrap">
              <p className="study-next">
                A question I would investigate next is whether models with similar
                accuracy rely on the same anatomical features and whether those features
                remain informative at another hospital.
              </p>
              <ul className="study-links" aria-label="Links for the chest radiograph study">
                <li>
                  <a href={CXR_PAPER}>Read the paper</a>
                </li>
                <li>
                  <a href={CXR_PMC}>Full text and figures (PMC)</a>
                </li>
              </ul>
            </div>
          </article>
        </section>

        {/* ---------------------------------------------------------- */}
        <section className="section" id="projects" aria-labelledby="projects-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="projects-title">Selected engineering and research projects</h2>
            </div>
            <ul className="project-list">
              <li className="project">
                <h3>Medical imaging models for clinical software</h3>
                <p className="where">HealthHub Inc., Seoul · 2021–2023</p>
                <p className="summary">
                  I developed and deployed deep learning models across CT, MRI, X-ray,
                  ultrasound, and cone-beam CT, including models that segment lung
                  nodules, brain tumors, mandibular canals, and thyroid nodules. I
                  integrated models into HealthHub&rsquo;s DICOMLINK imaging platform and
                  co-authored five peer-reviewed papers from this work, including a{" "}
                  <a href={BRAIN_TUMOR_PAPER}>first-author study on brain tumor segmentation</a>.
                </p>
              </li>
              <li className="project">
                <h3>Wind turbine blade exterior inspection with SAM 3.1</h3>
                <p className="where">Advisor Lauren, Seoul · 2026</p>
                <p className="summary">
                  I developed a product that detects and outlines surface defects in
                  drone imagery of wind turbine blades. I fine-tuned SAM 3.1, tested how
                  language and inspection metadata affected segmentation, and integrated
                  the model into the production inspection system. On held-out images,
                  the system achieved 85% recall and 79% precision.
                </p>
                <p className="project-links">
                  <a href={BLADE_VLM_CODE}>Code and notes for the language and metadata experiments</a>
                </p>
              </li>
              <li className="project">
                <h3>Wind turbine blade interior inspection with DINOv3 features</h3>
                <p className="where">Advisor Lauren, Seoul · 2026</p>
                <p className="summary">
                  A separate inspection product for images and video captured by drones
                  inside turbine blades. I combined features from the DINOv3 vision
                  foundation model with anomaly detection techniques to flag potential
                  defects in the interior footage.
                </p>
              </li>
              <li className="project">
                <h3>
                  Synthetic data for drone 6D pose estimation{" "}
                  <span className="status">Manuscript under review</span>
                </h3>
                <p className="where">Advisor Lauren, Seoul · 2026</p>
                <p className="summary">
                  I built simulations in NVIDIA Isaac Sim and applied domain
                  randomization to generate a synthetic dataset for estimating a drone
                  camera&rsquo;s 3D position and orientation relative to a landing target
                  on a ship. I used that dataset for research on 6D pose estimation.
                </p>
                <p className="project-links">
                  <a href={POSE_CODE}>Code for the pose estimation study</a>
                </p>
              </li>
            </ul>
          </div>
        </section>

        {/* ---------------------------------------------------------- */}
        <section className="section" id="publications" aria-labelledby="publications-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="publications-title">Publications</h2>
            </div>
            <PublicationList published={publications} underReview={underReview} />
          </div>
        </section>

        {/* ---------------------------------------------------------- */}
        <section className="section" id="background" aria-labelledby="background-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="background-title">Background</h2>
            </div>
            <ul className="timeline">
              <li>
                <span className="when">2026–present</span>
                <div>
                  <p className="what">
                    AI Research Engineer, <a href={ADVISOR_LAUREN}>Advisor Lauren</a>, Seoul
                  </p>
                </div>
              </li>
              <li>
                <span className="when">2023–2025</span>
                <div>
                  <p className="what">M.S. in Biomedical Science, Seoul National University</p>
                  <p className="detail">
                    Thesis:{" "}
                    <a href={THESIS}>
                      AI-Driven Opportunistic Screening for Cardiovascular Disease Risk
                      Using Abdominal CT Scans
                    </a>
                    . Advisor: Sang Min Park. Graduate researcher in the Health System Data
                    Science Lab.
                  </p>
                </div>
              </li>
              <li>
                <span className="when">2021–2023</span>
                <div>
                  <p className="what">AI Research Engineer, HealthHub Inc., Seoul</p>
                </div>
              </li>
              <li>
                <span className="when">2016–2020</span>
                <div>
                  <p className="what">
                    B.S. in Electrical Engineering, National University of Sciences and
                    Technology (NUST), Islamabad
                  </p>
                </div>
              </li>
            </ul>
            <p className="pub-note">
              Full details in my <a href={CV_PATH}>CV (PDF)</a>.
            </p>
          </div>
        </section>

        {/* ---------------------------------------------------------- */}
        <section className="section" id="contact" aria-labelledby="contact-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="contact-title">Contact</h2>
            </div>
            <ul className="contact-list">
              <li>
                <span className="k">Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <span className="k">CV</span>
                <a href={CV_PATH}>Azka_Rehman_CV.pdf</a>
              </li>
              <li>
                <span className="k">Scholar</span>
                <a href={profile.scholar}>Google Scholar profile</a>
              </li>
              <li>
                <span className="k">Code</span>
                <a href={profile.github}>github.com/Azkarehman</a>
              </li>
              <li>
                <span className="k">LinkedIn</span>
                <a href={profile.linkedin}>linkedin.com/in/azka-rehman-097640178</a>
              </li>
              <li>
                <span className="k">Location</span>
                <span>{profile.location}</span>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap row">
          <span>© 2026 Azka Rehman · Updated December 2026</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </div>
  );
}
