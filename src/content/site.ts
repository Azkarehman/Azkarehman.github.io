/**
 * All homepage text and bibliographic data.
 *
 * Bibliographic entries were checked against Crossref and the publishers'
 * records (titles, author order, venue, volume, pages, DOI). Keep titles
 * exactly as published and author lists in published order.
 */

export type Author = { name: string; self?: boolean; equal?: boolean };

export type Publication = {
  title: string;
  authors: Author[];
  venue: string;
  /** Volume, issue, pages or article number, as published. */
  details?: string;
  year: number;
  status: "published" | "under-review";
  /** Short label shown next to the venue, e.g. "First author". */
  role?: string;
  links: { label: string; href: string }[];
};

export type ConcordanceRow = { model: string; value: number; highlight?: boolean };

export const CV_PATH = "/images/Azka_Rehman_CV.pdf";

export const profile = {
  name: "Azka Rehman",
  lede:
    "My research asks what deep learning models can learn from routine medical images about conditions the scan was not acquired to measure. In first- and co-first-author studies, I asked whether an abdominal CT scan could improve cardiovascular risk prediction and what a chest radiograph could reveal about carotid atherosclerosis.",
  role: "AI Research Engineer at Advisor Lauren, an AI company in Seoul · M.S. in Biomedical Science, Seoul National University, 2025",
  email: "azkarehman2598@gmail.com",
  scholar: "https://scholar.google.com/citations?user=l_B-GWgAAAAJ&hl=en",
  github: "https://github.com/Azkarehman",
  linkedin: "https://www.linkedin.com/in/azka-rehman-097640178",
  location: "Seoul, South Korea",
};

const self = (name = "Azka Rehman"): Author => ({ name, self: true });

export const publications: Publication[] = [
  {
    title:
      "Opportunistic Screening of Carotid Atherosclerosis and Cardiovascular Mortality Risk Using Chest Radiographs: A Comparative Study of Foundation Models",
    authors: [
      { name: "Azka Rehman", self: true, equal: true },
      { name: "Jaewon Kim", equal: true },
      { name: "Hyeokjong Lee" },
      { name: "Jooyoung Chang" },
      { name: "Sang Min Park" },
    ],
    venue: "Journal of the American Heart Association",
    details: "15(17): e048485",
    year: 2026,
    status: "published",
    role: "Co-first author",
    links: [
      { label: "Paper", href: "https://doi.org/10.1161/JAHA.125.048485" },
      { label: "Full text (PMC)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13695799/" },
    ],
  },
  {
    title:
      "SA-AVAE: A sex-Aware adversarial variational autoencoder network for biological brain age estimation in IoMT-Enabled multimodal neuroimages",
    authors: [
      { name: "Abd Ur Rehman" },
      self(),
      { name: "Muhammad Umar Farooq" },
      { name: "Taehyun Lee" },
      { name: "Tariq M. Khan" },
      { name: "Imran Razzak" },
      { name: "Sung-Min Gho" },
      { name: "Aleum Lee" },
      { name: "Dong-Kyu Chae" },
      { name: "Muhammad Usman" },
    ],
    venue: "Internet of Things",
    details: "37: 101893",
    year: 2026,
    status: "published",
    links: [{ label: "Paper", href: "https://doi.org/10.1016/j.iot.2026.101893" }],
  },
  {
    title:
      "SSMT-Net: A Semi-Supervised Multitask Transformer-Based Network for Thyroid Nodule Segmentation in Ultrasound Images",
    authors: [
      { name: "Muhammad Umar Farooq" },
      { name: "Abd Ur Rehman" },
      self(),
      { name: "Muhammad Usman" },
      { name: "Dong-Kyu Chae" },
    ],
    venue: "IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)",
    details: "pp. 6069–6079",
    year: 2026,
    status: "published",
    links: [
      { label: "Paper", href: "https://doi.org/10.1109/WACV61042.2026.00587" },
      {
        label: "Open access (CVF)",
        href: "https://openaccess.thecvf.com/content/WACV2026/html/Farooq_SSMT-Net_A_Semi-Supervised_Multitask_Transformer-Based_Network_for_Thyroid_Nodule_Segmentation_WACV_2026_paper.html",
      },
    ],
  },
  {
    title:
      "Advancing Metaverse-Based Healthcare With Multimodal Neuroimaging Fusion via Multi-Task Adversarial Variational Autoencoder for Brain Age Estimation",
    authors: [
      { name: "Muhammad Usman" },
      self(),
      { name: "Abdullah Shahid" },
      { name: "Abd Ur Rehman" },
      { name: "Sung-Min Gho" },
      { name: "Aleum Lee" },
      { name: "Tariq M. Khan" },
      { name: "Imran Razzak" },
    ],
    venue: "IEEE Journal of Biomedical and Health Informatics",
    details: "30(3): 1867–1875 (early access 2024)",
    year: 2026,
    status: "published",
    links: [
      { label: "Paper", href: "https://doi.org/10.1109/JBHI.2024.3505421" },
      { label: "Preprint (arXiv)", href: "https://arxiv.org/abs/2411.10100" },
    ],
  },
  {
    title:
      "Opportunistic AI for enhanced cardiovascular disease risk stratification using abdominal CT scans",
    authors: [
      self(),
      { name: "Jaewon Kim" },
      { name: "Hyeokjong Lee" },
      { name: "Jooyoung Chang" },
      { name: "Sang Min Park" },
    ],
    venue: "Computerized Medical Imaging and Graphics",
    details: "120: 102493",
    year: 2025,
    status: "published",
    role: "First author",
    links: [{ label: "Paper", href: "https://doi.org/10.1016/j.compmedimag.2025.102493" }],
  },
  {
    title:
      "Optimizing retinal images based carotid atherosclerosis prediction with explainable foundation models",
    authors: [
      { name: "Hyeokjong Lee", equal: true },
      { name: "Jaewon Kim", equal: true },
      { name: "Sangmin Kwak" },
      self(),
      { name: "Sang Min Park" },
      { name: "Jooyoung Chang" },
    ],
    venue: "npj Digital Medicine",
    details: "8: 582",
    year: 2025,
    status: "published",
    links: [
      { label: "Paper", href: "https://doi.org/10.1038/s41746-025-01957-9" },
      { label: "Full text (PMC)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12484881/" },
    ],
  },
  {
    title:
      "Multi-encoder self-adaptive hard attention network with maximum intensity projections for lung nodule segmentation",
    authors: [
      { name: "Muhammad Usman" },
      self(),
      { name: "Abd Ur Rehman" },
      { name: "Abdullah Shahid" },
      { name: "Tariq Mahmood Khan" },
      { name: "Imran Razzak" },
      { name: "Minyoung Chung" },
      { name: "Yeong-Gil Shin" },
    ],
    venue: "Computers in Biology and Medicine",
    details: "197: 111059",
    year: 2025,
    status: "published",
    links: [
      { label: "Paper", href: "https://doi.org/10.1016/j.compbiomed.2025.111059" },
      { label: "Preprint (arXiv)", href: "https://arxiv.org/abs/2304.01576" },
    ],
  },
  {
    title:
      "MEDS-Net: Multi-encoder based self-distilled network with bidirectional maximum intensity projections fusion for lung nodule detection",
    authors: [
      { name: "Muhammad Usman" },
      self(),
      { name: "Abdullah Shahid" },
      { name: "Siddique Latif" },
      { name: "Yeong-Gil Shin" },
    ],
    venue: "Engineering Applications of Artificial Intelligence",
    details: "129: 107597",
    year: 2024,
    status: "published",
    links: [{ label: "Paper", href: "https://doi.org/10.1016/j.engappai.2023.107597" }],
  },
  {
    title:
      "Intelligent healthcare system for IoMT-integrated sonography: Leveraging multi-scale self-guided attention networks and dynamic self-distillation",
    authors: [
      { name: "Muhammad Usman" },
      self(),
      { name: "Sharjeel Masood" },
      { name: "Tariq Mahmood Khan" },
      { name: "Junaid Qadir" },
    ],
    venue: "Internet of Things",
    details: "25: 101065",
    year: 2024,
    status: "published",
    links: [{ label: "Paper", href: "https://doi.org/10.1016/j.iot.2024.101065" }],
  },
  {
    title: "Selective Deeply Supervised Multi-Scale Attention Network for Brain Tumor Segmentation",
    authors: [
      self(),
      { name: "Muhammad Usman" },
      { name: "Abdullah Shahid" },
      { name: "Siddique Latif" },
      { name: "Junaid Qadir" },
    ],
    venue: "Sensors",
    details: "23(4): 2346",
    year: 2023,
    status: "published",
    role: "First author",
    links: [{ label: "Paper", href: "https://doi.org/10.3390/s23042346" }],
  },
  {
    title:
      "Dual-Stage Deeply Supervised Attention-Based Convolutional Neural Networks for Mandibular Canal Segmentation in CBCT Scans",
    authors: [
      { name: "Muhammad Usman" },
      self(),
      { name: "Amal Muhammad Saleem" },
      { name: "Rabeea Jawaid" },
      { name: "Shi-Sub Byon" },
      { name: "Sung-Hyun Kim" },
      { name: "Byoung-Dai Lee" },
      { name: "Min-Suk Heo" },
      { name: "Yeong-Gil Shin" },
    ],
    venue: "Sensors",
    details: "22(24): 9877",
    year: 2022,
    status: "published",
    links: [{ label: "Paper", href: "https://doi.org/10.3390/s22249877" }],
  },
];

export const underReview: Publication[] = [
  {
    title:
      "Geometry-Conditioned Landmark Network for Monocular 6-DoF Pose Estimation of Shipborne UAV Landing Targets",
    authors: [
      self(),
      { name: "Tae Jun Kim" },
      { name: "Ji Il Park" },
      { name: "Hwaseob Lee" },
      { name: "Minsung Han" },
    ],
    venue: "",
    year: 2026,
    status: "under-review",
    links: [],
  },
];
