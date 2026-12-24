import { ArrowUpRight, X } from "lucide-react";
import { useRef, useState } from "react";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  body: string;
  image: string;
  width: number;
  height: number;
  thumb: string;
  verify?: { href: string; label: string; code?: string };
}

const certificates: Certificate[] = [
  {
    id: "aws",
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services (AWS)",
    date: "July 2025, valid to July 2028",
    body: "This industry-standard certification validates technical expertise in designing and deploying scalable, highly available, and fault-tolerant systems on the AWS platform. It demonstrates a deep understanding of cloud security, networking, and storage best practices.",
    image: "/images/aws.jpeg",
    width: 1987,
    height: 1536,
    thumb: "/images/thumbs/aws.jpg",
    verify: {
      href: "https://aws.amazon.com/verification",
      label: "Verify with AWS",
      code: "ce605591920b4bd5a770123a72bb092d",
    },
  },
  {
    id: "samsung",
    title: "Coding and Programming",
    issuer: "Samsung Innovation Campus",
    date: "December 2024 – June 2025",
    body: "Completed an intensive six-month technical program focused on core coding and programming disciplines. This collaboration between Samsung and the Institute of Engineering (Pulchowk Campus) emphasizes practical problem-solving and software development skills.",
    image: "/images/sic.jpeg",
    width: 1600,
    height: 1119,
    thumb: "/images/thumbs/sic.jpg",
  },
  {
    id: "ml",
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI & Stanford University (via Coursera)",
    date: "May 2025",
    body: "Authorized by Stanford University and led by Andrew Ng, this course covers the foundational concepts of Machine Learning. Gained hands-on experience building machine learning models using Python, specifically focusing on supervised learning techniques like linear regression and logistic classification.",
    image: "/images/supervised.jpg",
    width: 1600,
    height: 1237,
    thumb: "/images/thumbs/supervised.jpg",
    verify: {
      href: "https://coursera.org/verify/LFEXKJGQ1VGU",
      label: "Verify on Coursera",
    },
  },
  {
    id: "delta",
    title: "Delta (Full Stack Web Development)",
    issuer: "Apna College",
    body: "A comprehensive Full Stack Web Development program covering both front-end and back-end technologies. The curriculum focused on building end-to-end web applications using the MERN stack (MongoDB, Express.js, React, and Node.js) and modern web standards like HTML5 and CSS3.",
    image: "/images/delta.jpg",
    width: 1600,
    height: 1138,
    thumb: "/images/thumbs/delta.jpg",
  },
];

/** Native <dialog>: focus trapping, Escape and focus return come from the browser. */
export function Certificates() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<Certificate>(certificates[0]);

  const open = (c: Certificate) => {
    setCurrent(c);
    dialog.current?.showModal();
  };

  return (
    <>
      <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
        {certificates.map(c => (
          <li key={c.id} className="group relative flex flex-col">
            <img
              src={c.thumb}
              width={640}
              height={Math.round((640 * c.height) / c.width)}
              loading="lazy"
              decoding="async"
              alt=""
              className="aspect-4/3 w-full rounded-lg border border-border object-cover transition-transform duration-300 group-hover:-translate-y-1"
            />
            <h3 className="mt-4 leading-snug sm:text-lg font-semibold text-primary">
              <button
                type="button"
                onClick={() => open(c)}
                className="text-left after:absolute after:inset-0 group-hover:text-accent"
              >
                {c.title}
                <span className="sr-only">, view certificate</span>
              </button>
            </h3>
            <p className="mt-1.5 text-[0.9375rem] text-foreground/80">
              {c.issuer}
            </p>
            {c.date && (
              <p className="mt-1 text-sm text-muted-foreground">{c.date}</p>
            )}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="certificate-title"
        onClick={e => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-h-[92dvh] w-[min(60rem,calc(100vw-2rem))] max-w-none overflow-y-auto overscroll-contain rounded-xl bg-card text-foreground backdrop:bg-black/75"
      >
        <div className="p-4 sm:p-6">
          <div className="mb-4 flex items-start justify-between gap-4">
            <h2
              id="certificate-title"
              className="font-display text-2xl font-semibold text-primary"
            >
              {current.title}
            </h2>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
              className="-mt-1 -mr-1 grid size-11 flex-none place-items-center rounded-full hover:bg-secondary"
            >
              <X aria-hidden />
            </button>
          </div>
          <img
            key={current.id}
            src={current.image}
            width={current.width}
            height={current.height}
            loading="lazy"
            alt={`${current.title} certificate awarded to Anil BK`}
            className="h-auto w-full rounded-lg bg-secondary"
          />
          <p className="mt-5 font-medium text-primary">
            {current.issuer}
            {current.date && (
              <span className="font-normal text-muted-foreground">
                {" "}
                · {current.date}
              </span>
            )}
          </p>
          <p className="mt-2 max-w-[65ch] text-foreground/80">{current.body}</p>
          {current.verify && (
            <div className="mt-4">
              <a
                href={current.verify.href}
                target="_blank"
                rel="noopener"
                className="underline decoration-gold-soft underline-offset-4 hover:text-accent transition-colors inline-flex items-center gap-1 font-medium"
              >
                {current.verify.label}{" "}
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
              {current.verify.code && (
                <p className="mt-1 text-sm break-all text-muted-foreground">
                  Validation number{" "}
                  <span className="text-foreground select-all">
                    {current.verify.code}
                  </span>
                </p>
              )}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
