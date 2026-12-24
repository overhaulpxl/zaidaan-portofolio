import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import rawManifest from "@/content/testimonials-manifest.json";
import type { TestimonialsManifest } from "@/types/middleman";
import { getAdminSupabase } from "@/lib/supabase/admin";
import { logoutAction, persistSessionAction } from "@/lib/actions/console";
import { fetchAllVouches, type VouchItem } from "@/lib/supabase/data";
import {
  CONSOLE_COOKIE,
  getConsoleSecret,
  safeKeyEqual,
  verifyConsoleSessionValue,
} from "@/lib/console-session";
import { ConsoleManager, type ProjectRow, type CertificateRow, type SettingsRow } from "@/components/console/console-manager";
import Link from "next/link";

const manifest = rawManifest as unknown as TestimonialsManifest;

type ConsolePageProps = {
  searchParams: Promise<{ key?: string }>;
};

export default async function ConsolePage({ searchParams }: ConsolePageProps) {
  const params = await searchParams;
  const cookieStore = await cookies();
  const authCookie = cookieStore.get(CONSOLE_COOKIE);

  let hasValidKey = false;
  try {
    hasValidKey = Boolean(params.key && safeKeyEqual(params.key, getConsoleSecret()));
  } catch {
    hasValidKey = false;
  }
  const hasValidCookie = verifyConsoleSessionValue(authCookie?.value);
  const isAuthenticated = hasValidCookie || hasValidKey;

  // Slow down brute-force attempts against the key gate
  if (params.key && !hasValidKey) {
    await new Promise((resolve) => setTimeout(resolve, 750));
  }

  // Stealth gate: trigger true 404 Not Found if unauthenticated
  if (!isAuthenticated) {
    notFound();
  }

  // Fetch live administrative datasets from Supabase
  const admin = getAdminSupabase();

  const [projectsRes, certsRes, settingsRes, vouchesList] = await Promise.all([
    admin.from("projects").select("*").order("sort_order", { ascending: true }),
    admin.from("certificates").select("*").order("sort_order", { ascending: true }),
    admin.from("site_settings").select("value").eq("key", "general").single(),
    fetchAllVouches(),
  ]);

  const projects: ProjectRow[] = projectsRes.data || [];
  const certificates: CertificateRow[] = certsRes.data || [];
  const vouches: VouchItem[] = vouchesList || [];
  const settings: SettingsRow = {
    availability: settingsRes.data?.value?.availability || "Available for Select Opportunities",
    totalProofs: Number(settingsRes.data?.value?.totalProofs) || 2451,
    whatsappVisible: settingsRes.data?.value?.whatsappVisible !== false,
    contactEmail:
      typeof settingsRes.data?.value?.contactEmail === "string" &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settingsRes.data.value.contactEmail)
        ? settingsRes.data.value.contactEmail
        : "me@zaidaan.my.id",
  };

  const manifestStats = {
    count: manifest.count || manifest.items?.length || 2451,
    generatedAt: manifest.generatedAt || "2026-11-14",
    storageUrl: process.env.NEXT_PUBLIC_SUPABASE_STORAGE_URL || "",
  };

  return (
    <ConsoleManager
      initialProjects={projects}
      initialCertificates={certificates}
      initialVouches={vouches}
      initialSettings={settings}
      manifestStats={manifestStats}
      railFooter={
        <div className="console-links">
          <Link href="/">Home page</Link>
          <Link href="/work">Project archive</Link>
          <Link href="/middleman">Middleman page</Link>
          <form action={logoutAction}><button type="submit">Log out</button></form>
        </div>
      }
      notice={
        hasValidKey && !hasValidCookie ? (
          <form action={persistSessionAction} className="mb-10 flex flex-wrap items-center justify-between gap-4 border border-black p-5">
            <p>Stay signed in on this device for 7 days, without the key in the address.</p>
            <button type="submit" className="btn" data-solid>Remember this device</button>
          </form>
        ) : null
      }
    />
  );
}
