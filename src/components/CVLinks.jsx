const CV_URL = "/Maher_Turki_AI_Engineer_CV.pdf";
const CV_FILENAME = "Maher_Turki_AI_Engineer_CV.pdf";

const EyeIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
    <circle cx="12" cy="12" r="2.5" />
  </svg>
);

const DownloadIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" />
  </svg>
);

export const CVViewLink = ({ className, onClick, children = "View CV" }) => (
  <a
    className={className}
    href={CV_URL}
    target="_blank"
    rel="noopener noreferrer"
    onClick={onClick}
  >
    <EyeIcon />
    {children}
  </a>
);

export const CVDownloadLink = ({ className, onClick, children = "Download CV" }) => (
  <a
    className={className}
    href={CV_URL}
    download={CV_FILENAME}
    onClick={onClick}
  >
    <DownloadIcon />
    {children}
  </a>
);
