"use client";

import { useState, useTransition, type InputHTMLAttributes, type ReactNode } from "react";
import Link from "next/link";
import "./console.css";
import {
  saveProjectAction,
  deleteProjectAction,
  toggleProjectFieldAction,
  saveCertificateAction,
  deleteCertificateAction,
  toggleCertificatePublishedAction,
  saveSiteSettingsAction,
  updateVouchStatusAction,
  deleteVouchAction,
  exportSiteSettingsAction,
  updateVouchAction,
} from "@/lib/actions/console";
import type { VouchItem } from "@/lib/supabase/data";

export type ProjectRow = {
  id: string;
  slug: string;
  title: string;
  category: string;
  filters?: string[];
  status: string;
  description: string;
  role: string;
  technologies?: string[];
  featured_technologies?: string[];
  year?: string | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
  links?: { label: string; href: string }[];
  media?: unknown;
};

export type CertificateRow = {
  id: string;
  title: string;
  issuer?: string | null;
  issued_label: string;
  issued_date?: string | null;
  level?: string | null;
  score_label?: string | null;
  score_value?: string | null;
  duration?: string | null;
  document_url?: string | null;
  published: boolean;
  sort_order: number;
};

export type SettingsRow = {
  availability: string;
  totalProofs: number;
  whatsappVisible?: boolean;
  contactEmail?: string;
};

type Props = {
  initialProjects: ProjectRow[];
  initialCertificates: CertificateRow[];
  initialVouches?: VouchItem[];
  initialSettings: SettingsRow;
  manifestStats: {
    count: number;
    generatedAt: string;
    storageUrl: string;
  };
  /** Links and the logout form at the foot of the rail. */
  railFooter: ReactNode;
  /** Shown above the records, e.g. the "remember this device" prompt. */
  notice?: ReactNode;
};

type Tab = "projects" | "certificates" | "vouches" | "settings" | "testimonials";

const dateFormat: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" };

function Field({ label, hint, ...input }: { label: string; hint?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="field">
      {label}
      <input {...input} />
      {hint && <small>{hint}</small>}
    </label>
  );
}

function Switch({ on, label, disabled, onToggle }: { on: boolean; label: string; disabled: boolean; onToggle: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} disabled={disabled} onClick={onToggle} className="switch">
      <i aria-hidden="true" />
      {label}
    </button>
  );
}

function Title({ text, children, action }: { text: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="console-head">
      <div>
        <h1 key={text}>
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">
            {[...text].map((letter, index) => (
              <span key={index} data-letter style={{ "--i": index } as React.CSSProperties}>{letter}</span>
            ))}
          </span>
        </h1>
        <p>{children}</p>
      </div>
      {action}
    </div>
  );
}

export function ConsoleManager({
  initialProjects,
  initialCertificates,
  initialVouches = [],
  initialSettings,
  manifestStats,
  railFooter,
  notice,
}: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("projects");
  const [vouches, setVouches] = useState<VouchItem[]>(initialVouches);
  const [vouchFilter, setVouchFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [vouchVisibleCount, setVouchVisibleCount] = useState(25);
  const [editingVouchId, setEditingVouchId] = useState<string | null>(null);
  const [vouchDraft, setVouchDraft] = useState<VouchItem | null>(null);
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Editing state for Project
  const [editingProject, setEditingProject] = useState<ProjectRow | null>(null);
  const [showProjectForm, setShowProjectForm] = useState(false);

  // Editing state for Certificate
  const [editingCert, setEditingCert] = useState<CertificateRow | null>(null);
  const [showCertForm, setShowCertForm] = useState(false);

  function notify(text: string, type: "success" | "error" = "success") {
    setFeedback({ type, text });
    setTimeout(() => setFeedback(null), 4000);
  }

  function run(action: () => Promise<unknown>, done: string) {
    startTransition(async () => {
      try {
        await action();
        notify(done);
      } catch (err: unknown) {
        notify(err instanceof Error ? err.message : "Something went wrong. Try again.", "error");
      }
    });
  }

  // Handle Vouch Status Update (Approve / Reject)
  async function handleVouchStatus(id: string, nextStatus: "approved" | "rejected") {
    startTransition(async () => {
      try {
        await updateVouchStatusAction(id, nextStatus);
        setVouches((prev) =>
          prev.map((v) => (v.id === id ? { ...v, status: nextStatus } : v))
        );
        notify(`Review ${nextStatus}.`);
      } catch (err: unknown) {
        notify(err instanceof Error ? err.message : "Could not update the review.", "error");
      }
    });
  }

  // Vouch list filter + incremental rendering (pagination)
  const filteredVouches = vouches.filter(
    (v) => vouchFilter === "all" || v.status === vouchFilter
  );
  const visibleVouches = filteredVouches.slice(0, vouchVisibleCount);

  // Handle Vouch Edit (inline)
  function startVouchEdit(vouch: VouchItem) {
    setEditingVouchId(vouch.id);
    setVouchDraft({ ...vouch });
  }

  function cancelVouchEdit() {
    setEditingVouchId(null);
    setVouchDraft(null);
  }

  async function handleVouchEditSave() {
    if (!vouchDraft) return;
    const draft = vouchDraft;
    startTransition(async () => {
      try {
        await updateVouchAction(draft.id, {
          name: draft.name,
          handle: draft.handle,
          role: draft.role,
          rating: draft.rating,
          transactionNominal: draft.transactionNominal,
          comment: draft.comment,
        });
        setVouches((prev) => prev.map((v) => (v.id === draft.id ? { ...v, ...draft } : v)));
        setEditingVouchId(null);
        setVouchDraft(null);
        notify("Review updated.");
      } catch (err: unknown) {
        notify(err instanceof Error ? err.message : "Could not update the review.", "error");
      }
    });
  }

  // Handle Vouch Delete
  async function handleVouchDelete(id: string, name: string) {
    if (!window.confirm(`Delete the review from "${name}"? This cannot be undone.`)) {
      return;
    }
    startTransition(async () => {
      try {
        await deleteVouchAction(id);
        setVouches((prev) => prev.filter((v) => v.id !== id));
        if (editingVouchId === id) {
          setEditingVouchId(null);
          setVouchDraft(null);
        }
        notify("Review deleted.");
      } catch (err: unknown) {
        notify(err instanceof Error ? err.message : "Could not delete the review.", "error");
      }
    });
  }

  // Handle Project Form Submission
  async function handleProjectSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      try {
        await saveProjectAction(formData);
        notify("Project saved.");
        setShowProjectForm(false);
        setEditingProject(null);
      } catch (err: unknown) {
        notify(err instanceof Error ? err.message : "Failed to save project", "error");
      }
    });
  }

  // Handle Certificate Form Submission
  async function handleCertSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      try {
        await saveCertificateAction(formData);
        notify("Certificate saved.");
        setShowCertForm(false);
        setEditingCert(null);
      } catch (err: unknown) {
        notify(err instanceof Error ? err.message : "Failed to save certificate", "error");
      }
    });
  }

  // Handle Site Settings Submission
  async function handleSettingsSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      try {
        await saveSiteSettingsAction(formData);
        notify("Settings saved.");
      } catch (err: unknown) {
        notify(err instanceof Error ? err.message : "Failed to save settings", "error");
      }
    });
  }

  // Export site_settings as a downloadable JSON backup
  async function handleExportSettings() {
    startTransition(async () => {
      try {
        const { filename, payload } = await exportSiteSettingsAction();
        const blob = new Blob([payload], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = filename;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        URL.revokeObjectURL(url);
        notify("Settings backup downloaded.");
      } catch (err: unknown) {
        notify(err instanceof Error ? err.message : "Failed to export settings", "error");
      }
    });
  }

  const pendingCount = vouches.filter((v) => v.status === "pending").length;
  const tabs: { id: Tab; label: string; count?: number }[] = [
    { id: "projects", label: "Projects", count: initialProjects.length },
    { id: "certificates", label: "Certificates", count: initialCertificates.length },
    { id: "vouches", label: "Reviews", count: vouches.length },
    { id: "testimonials", label: "Proofs", count: manifestStats.count },
    { id: "settings", label: "Settings" },
  ];
  const projectLinks = editingProject?.links ?? [];

  return (
    <div className="console">
      {isPending && <div className="console-busy" aria-hidden="true" />}
      <aside className="console-rail">
        <p className="console-brand">ZAIDAAN Console</p>
        <nav className="console-tabs" aria-label="Console sections">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setShowProjectForm(false);
                setShowCertForm(false);
                window.scrollTo({ top: 0, behavior: "instant" });
              }}
            >
              {tab.label}
              {tab.id === "vouches" && pendingCount > 0 ? (
                <small data-alert>{pendingCount} pending</small>
              ) : (
                tab.count !== undefined && <small>{tab.count.toLocaleString("en-US")}</small>
              )}
            </button>
          ))}
        </nav>
        {railFooter}
      </aside>

      <main className="console-main">
        {notice}

        {activeTab === "projects" && (
          <>
            <Title
              text="Projects"
              action={!showProjectForm && (
                <button type="button" className="btn" data-solid onClick={() => { setEditingProject(null); setShowProjectForm(true); }}>
                  Add project
                </button>
              )}
            >
              Shown on the home page and in the archive.
            </Title>

            {showProjectForm && (
              <form key={editingProject?.id ?? "new"} onSubmit={handleProjectSubmit} className="console-form">
                <h2>{editingProject ? `Edit ${editingProject.title}` : "New project"}</h2>
                {editingProject && <input type="hidden" name="id" value={editingProject.id} />}
                <div className="console-row" data-cols="2">
                  <Field label="Title" name="title" required autoFocus defaultValue={editingProject?.title} />
                  <Field label="Slug" name="slug" required defaultValue={editingProject?.slug} placeholder="project-name" />
                </div>
                <div className="console-row" data-cols="3">
                  <Field label="Category" name="category" defaultValue={editingProject?.category ?? "Websites"} />
                  <Field label="Status" name="status" defaultValue={editingProject?.status ?? "Completed · Live"} />
                  <Field label="Order" name="sort_order" type="number" defaultValue={editingProject?.sort_order ?? 0} />
                </div>
                <Field label="Role" name="role" defaultValue={editingProject?.role} />
                <label className="field">
                  Description
                  <textarea name="description" rows={3} defaultValue={editingProject?.description} />
                </label>
                <div className="console-row" data-cols="3">
                  <Field label="Technologies" name="technologies" defaultValue={editingProject?.technologies?.join(", ")} hint="Separate with commas." />
                  <Field label="Highlighted technologies" name="featured_technologies" defaultValue={editingProject?.featured_technologies?.join(", ")} hint="Separate with commas." />
                  <Field label="Archive filters" name="filters" defaultValue={editingProject?.filters?.join(", ")} hint="Empty uses the category." />
                </div>
                {Array.from({ length: Math.max(2, projectLinks.length) }, (_, index) => (
                  <div key={index} className="console-row" data-cols="2">
                    <Field label={`Link ${index + 1} label`} name="link_label" defaultValue={projectLinks[index]?.label} placeholder="Visit Website" />
                    <Field label={`Link ${index + 1} address`} name="link_href" defaultValue={projectLinks[index]?.href} placeholder="https://" />
                  </div>
                ))}
                <div className="flex flex-wrap gap-x-8 gap-y-3">
                  <label className="check"><input type="checkbox" name="featured" defaultChecked={editingProject?.featured ?? true} /> On the home page</label>
                  <label className="check"><input type="checkbox" name="published" defaultChecked={editingProject?.published ?? true} /> Published</label>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="submit" disabled={isPending} className="btn" data-solid>{isPending ? "Saving…" : "Save project"}</button>
                  <button type="button" className="btn" onClick={() => setShowProjectForm(false)}>Cancel</button>
                </div>
              </form>
            )}

            <div className="records">
              {initialProjects.map((project) => (
                <article key={project.id} className="record" data-muted={project.published ? undefined : ""}>
                  <div className="min-w-0">
                    <h2>{project.title}</h2>
                    <div className="record-meta">
                      <span>{project.category}</span>
                      <span>{project.status}</span>
                      <span>/{project.slug}</span>
                      <span>Order {project.sort_order}</span>
                    </div>
                  </div>
                  <div className="record-actions">
                    <Switch on={project.featured} label="Home" disabled={isPending} onToggle={() => run(() => toggleProjectFieldAction(project.id, "featured", !project.featured), `${project.title} is ${project.featured ? "off" : "on"} the home page.`)} />
                    <Switch on={project.published} label="Live" disabled={isPending} onToggle={() => run(() => toggleProjectFieldAction(project.id, "published", !project.published), `${project.title} is ${project.published ? "hidden" : "live"}.`)} />
                    <button type="button" className="btn" aria-label={`Edit ${project.title}`} onClick={() => { setEditingProject(project); setShowProjectForm(true); }}>Edit</button>
                    <button
                      type="button"
                      className="btn"
                      data-danger
                      disabled={isPending}
                      aria-label={`Delete ${project.title}`}
                      onClick={() => {
                        if (confirm(`Delete project "${project.title}"? This cannot be undone.`)) run(() => deleteProjectAction(project.id), `${project.title} deleted.`);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {activeTab === "certificates" && (
          <>
            <Title
              text="Certificates"
              action={!showCertForm && (
                <button type="button" className="btn" data-solid onClick={() => { setEditingCert(null); setShowCertForm(true); }}>
                  Add certificate
                </button>
              )}
            >
              Shown in the credentials chapter.
            </Title>

            {showCertForm && (
              <form key={editingCert?.id ?? "new"} onSubmit={handleCertSubmit} className="console-form">
                <h2>{editingCert ? `Edit ${editingCert.title}` : "New certificate"}</h2>
                {editingCert && <input type="hidden" name="id" value={editingCert.id} />}
                <div className="console-row" data-cols="2">
                  <Field label="Title" name="title" required autoFocus defaultValue={editingCert?.title} />
                  <Field label="Issuer" name="issuer" defaultValue={editingCert?.issuer ?? ""} />
                </div>
                <div className="console-row" data-cols="3">
                  <Field label="Date shown" name="issued_label" required defaultValue={editingCert?.issued_label} placeholder="Jul 2025" />
                  <Field label="Level" name="level" defaultValue={editingCert?.level ?? ""} placeholder="B1" />
                  <Field label="Order" name="sort_order" type="number" defaultValue={editingCert?.sort_order ?? 0} />
                </div>
                <div className="console-row" data-cols="3">
                  <Field label="Score label" name="score_label" defaultValue={editingCert?.score_label ?? ""} />
                  <Field label="Score" name="score_value" defaultValue={editingCert?.score_value ?? ""} />
                  <Field label="Duration" name="duration" defaultValue={editingCert?.duration ?? ""} placeholder="14h 56m" />
                </div>
                <Field label="Document address" name="document_url" defaultValue={editingCert?.document_url ?? ""} hint="A file on this site or a Google Drive link." />
                <label className="check"><input type="checkbox" name="published" defaultChecked={editingCert?.published ?? true} /> Published</label>
                <div className="flex flex-wrap gap-2">
                  <button type="submit" disabled={isPending} className="btn" data-solid>{isPending ? "Saving…" : "Save certificate"}</button>
                  <button type="button" className="btn" onClick={() => setShowCertForm(false)}>Cancel</button>
                </div>
              </form>
            )}

            <div className="records">
              {initialCertificates.map((cert) => (
                <article key={cert.id} className="record" data-muted={cert.published ? undefined : ""}>
                  <div className="min-w-0">
                    <h2>{cert.title}</h2>
                    <div className="record-meta">
                      {cert.issuer && <span>{cert.issuer}</span>}
                      <span>{cert.issued_label}</span>
                      {cert.level && <span>Level {cert.level}</span>}
                      <span>Order {cert.sort_order}</span>
                      {cert.document_url && <a href={cert.document_url} target="_blank" rel="noopener noreferrer">View document</a>}
                    </div>
                  </div>
                  <div className="record-actions">
                    <Switch on={cert.published} label="Live" disabled={isPending} onToggle={() => run(() => toggleCertificatePublishedAction(cert.id, !cert.published), `${cert.title} is ${cert.published ? "hidden" : "live"}.`)} />
                    <button type="button" className="btn" aria-label={`Edit ${cert.title}`} onClick={() => { setEditingCert(cert); setShowCertForm(true); }}>Edit</button>
                    <button
                      type="button"
                      className="btn"
                      data-danger
                      disabled={isPending}
                      aria-label={`Delete ${cert.title}`}
                      onClick={() => {
                        if (confirm(`Delete certificate "${cert.title}"? This cannot be undone.`)) run(() => deleteCertificateAction(cert.id), `${cert.title} deleted.`);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {activeTab === "vouches" && (
          <>
            <Title text="Reviews">New reviews from the middleman page stay hidden until you approve them.</Title>
            <div className="console-filters" role="group" aria-label="Filter reviews">
              {(["all", "pending", "approved", "rejected"] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  className="btn capitalize"
                  aria-pressed={vouchFilter === status}
                  data-solid={vouchFilter === status ? "" : undefined}
                  onClick={() => { setVouchFilter(status); setVouchVisibleCount(25); }}
                >
                  {status} {status === "all" ? vouches.length : vouches.filter((v) => v.status === status).length}
                </button>
              ))}
            </div>

            <div className="records">
              {filteredVouches.length === 0 && <p className="py-12 text-[#55585a]">No {vouchFilter === "all" ? "" : `${vouchFilter} `}reviews.</p>}
              {visibleVouches.map((vouch) =>
                editingVouchId === vouch.id && vouchDraft ? (
                  <form key={vouch.id} className="console-form my-6" onSubmit={(event) => { event.preventDefault(); handleVouchEditSave(); }}>
                    <h2>Edit review</h2>
                    <div className="console-row" data-cols="2">
                      <Field label="Name" required minLength={2} autoFocus value={vouchDraft.name} onChange={(e) => setVouchDraft({ ...vouchDraft, name: e.target.value })} />
                      <Field label="Discord or Facebook" value={vouchDraft.handle || ""} onChange={(e) => setVouchDraft({ ...vouchDraft, handle: e.target.value })} />
                    </div>
                    <div className="console-row" data-cols="3">
                      <label className="field">
                        Role
                        <select value={vouchDraft.role} onChange={(e) => setVouchDraft({ ...vouchDraft, role: e.target.value })}>
                          {["Buyer", "Seller", "Trader", "Client"].map((role) => <option key={role}>{role}</option>)}
                        </select>
                      </label>
                      <Field label="Transaction amount" placeholder="Rp 115.000" value={vouchDraft.transactionNominal || ""} onChange={(e) => setVouchDraft({ ...vouchDraft, transactionNominal: e.target.value })} />
                      <label className="field">
                        Rating
                        <select value={vouchDraft.rating} onChange={(e) => setVouchDraft({ ...vouchDraft, rating: Number(e.target.value) })}>
                          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} / 5</option>)}
                        </select>
                      </label>
                    </div>
                    <label className="field">
                      Review
                      <textarea rows={3} required minLength={5} value={vouchDraft.comment} onChange={(e) => setVouchDraft({ ...vouchDraft, comment: e.target.value })} />
                    </label>
                    <div className="flex flex-wrap gap-2">
                      <button type="submit" disabled={isPending} className="btn" data-solid>{isPending ? "Saving…" : "Save review"}</button>
                      <button type="button" className="btn" onClick={cancelVouchEdit}>Cancel</button>
                    </div>
                  </form>
                ) : (
                  <article key={vouch.id} className="record" data-muted={vouch.status === "rejected" ? "" : undefined}>
                    <div className="min-w-0">
                      <h2>{vouch.name}</h2>
                      <blockquote>{vouch.comment}</blockquote>
                      <div className="record-meta">
                        <strong className="capitalize text-black">{vouch.status}</strong>
                        <span>{vouch.rating}/5</span>
                        <span>{vouch.role}</span>
                        {vouch.handle && <span>{vouch.handle}</span>}
                        {vouch.transactionNominal && <span>{vouch.transactionNominal}</span>}
                        <span>{new Date(vouch.createdAt).toLocaleString("en-US", dateFormat)}</span>
                      </div>
                    </div>
                    <div className="record-actions">
                      {vouch.status !== "approved" && <button type="button" className="btn" data-solid disabled={isPending} onClick={() => handleVouchStatus(vouch.id, "approved")}>Approve</button>}
                      {vouch.status !== "rejected" && <button type="button" className="btn" disabled={isPending} onClick={() => handleVouchStatus(vouch.id, "rejected")}>Reject</button>}
                      <button type="button" className="btn" disabled={isPending} aria-label={`Edit review from ${vouch.name}`} onClick={() => startVouchEdit(vouch)}>Edit</button>
                      <button type="button" className="btn" data-danger disabled={isPending} aria-label={`Delete review from ${vouch.name}`} onClick={() => handleVouchDelete(vouch.id, vouch.name)}>Delete</button>
                    </div>
                  </article>
                )
              )}
            </div>

            {filteredVouches.length > vouchVisibleCount && (
              <button type="button" className="btn mt-8" onClick={() => setVouchVisibleCount((prev) => prev + 25)}>
                Show {Math.min(25, filteredVouches.length - vouchVisibleCount)} more of {filteredVouches.length}
              </button>
            )}
          </>
        )}

        {activeTab === "testimonials" && (
          <>
            <Title text="Proofs" action={<Link href="/middleman" target="_blank" className="btn" data-solid>Open the gallery</Link>}>
              Transaction images on the middleman page.
            </Title>
            <p className="console-figure">{manifestStats.count.toLocaleString("en-US")}</p>
            <dl className="console-facts">
              <div><dt>Last updated</dt><dd>{manifestStats.generatedAt || "Unknown"}</dd></div>
              <div><dt>Stored at</dt><dd>{manifestStats.storageUrl || "Storage address is not set"}</dd></div>
            </dl>
          </>
        )}

        {activeTab === "settings" && (
          <>
            <Title text="Settings">Values used across the whole site.</Title>
            <form onSubmit={handleSettingsSubmit} className="console-form">
              <Field label="Availability" name="availability" defaultValue={initialSettings.availability} hint="Shown in the header and on the first screen." />
              <Field label="Contact email" name="contact_email" type="email" required defaultValue={initialSettings.contactEmail || "me@zaidaan.my.id"} hint="Shown in the contact chapter and in the data search engines read." />
              <Field label="Number of proofs" name="total_proofs" type="number" defaultValue={initialSettings.totalProofs} />
              <label className="check">
                <input type="checkbox" name="show_whatsapp" defaultChecked={initialSettings.whatsappVisible !== false} />
                <span>
                  Show WhatsApp
                  <small>When off, the link and your phone number are removed from the public page. The number stays saved.</small>
                </span>
              </label>
              <div><button type="submit" disabled={isPending} className="btn" data-solid>{isPending ? "Saving…" : "Save settings"}</button></div>
            </form>
            <div className="console-form">
              <h2>Backup</h2>
              <p className="max-w-[65ch] text-[#55585a]">The last 50 changes to settings and reviews are kept automatically. The download holds all of them in one file.</p>
              <div><button type="button" className="btn" onClick={handleExportSettings} disabled={isPending}>Download backup</button></div>
            </div>
          </>
        )}
      </main>

      <div role="status">
        {feedback && (
          <div className="console-toast" data-type={feedback.type}>
            <span>{feedback.text}</span>
            <button type="button" onClick={() => setFeedback(null)}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
}
