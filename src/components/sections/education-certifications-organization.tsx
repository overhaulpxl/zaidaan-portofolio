import type { CSSProperties } from "react";
import { fetchCertificates } from "@/lib/supabase/data";
import { EducationTimeline } from "./education-timeline";
import { ScrollWords } from "@/components/motion/scroll-letters";
import { organizations } from "@/content/organizations";
import "./credentials.css";

function ExternalArrow() {
  return (
    <svg className="w-3 h-3 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

export async function EducationSection() {
  const dynamicCertificates = await fetchCertificates();
  const publishedCertificates = dynamicCertificates.filter((certificate) => certificate.published).sort((a, b) => a.sortOrder - b.sortOrder);
  const orderedOrganizations = [...organizations].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div className="w-full px-[5vw] flex-grow">
      <section id="education" className="-mx-[5vw] pt-14 lg:pt-20">
        <div className="px-[5vw]">
          <div className="mb-10">
            <span className="font-['Inter'] text-[12px] font-semibold uppercase text-[#5c5f60] tracking-widest block mb-4">CHAPTER 06 / EDUCATION</span>
            <h2 data-scroll-heading className="font-['Montserrat'] text-[48px] md:text-[72px] font-black text-black uppercase leading-none tracking-[-0.02em]"><ScrollWords text="EDUCATION" /></h2>
          </div>
        </div>
        <EducationTimeline />
      </section>

      <section id="credentials" className="pt-14 pb-0 lg:pt-20 lg:pb-0 relative">
        <div className="mb-12 lg:mb-20 relative">
          <span id="certifications" className="absolute -top-28 pointer-events-none" aria-hidden="true" />
          <span className="font-['Inter'] text-[12px] font-semibold uppercase text-[#5c5f60] tracking-widest block mb-4">CHAPTER 07 / CREDENTIALS &amp; INVOLVEMENT</span>
          <h2 data-scroll-heading className="max-w-full font-['Montserrat'] text-[36px] min-[360px]:text-[40px] md:text-[64px] font-black text-black uppercase leading-none tracking-[-0.02em] mb-8"><ScrollWords text="CREDENTIALS & INVOLVEMENT" /></h2>
          <div className="w-full h-px bg-black" />
        </div>

        <h3 className="mb-6 font-['Montserrat'] text-[24px] font-bold text-black md:text-[28px]">Certifications</h3>
        <ol className="cert-pile">
          {publishedCertificates.map((certificate, index) => {
            const [figure, label] = certificate.level
              ? [certificate.level, "Level"]
              : certificate.scoreValue
                ? [certificate.scoreValue, certificate.scoreLabel ?? "Score"]
                : [certificate.issuedLabel.slice(-4), "Year issued"];
            return (
              <li key={certificate.title} data-cert style={{ "--i": index, "--side": index % 2 ? -1 : 1 } as CSSProperties}>
                <div className="cert-sheet">
                  <div className="cert-sheet__title">
                    {certificate.issuer ? <p className="cert-sheet__issuer">{certificate.issuer}</p> : null}
                    <h4>{certificate.title}</h4>
                  </div>
                  <p className="cert-sheet__figure"><strong data-focus-weight>{figure}</strong><span>{label}</span></p>
                  <div className="cert-sheet__details">
                    <p className="cert-sheet__facts">
                      <span>Issued {certificate.issuedLabel}</span>
                      {certificate.duration ? <span>Duration {certificate.duration}</span> : null}
                    </p>
                    {certificate.documentUrl ? (
                      <a href={certificate.documentUrl} target="_blank" rel="noopener noreferrer" className="group/link" aria-label={`View certificate: ${certificate.title}`}>
                        View certificate <ExternalArrow />
                      </a>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <h3 className="mb-6 mt-16 font-['Montserrat'] text-[24px] font-bold text-black md:text-[28px]">Organizations</h3>
        <ol className="org-list">
          {orderedOrganizations.map((organization) => (
            <li key={organization.name} className="near-row">
              <h4 data-focus-weight>{organization.name}</h4>
              <p>{organization.role}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
