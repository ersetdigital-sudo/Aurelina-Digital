import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Office",
  robots: { index: false, follow: false, nocache: true },
};

const hideChrome = `body:has(.office-root) > header,body:has(.office-root) > footer{display:none!important}body:has(.office-root){background:#f6f3ec}`;

export default function OfficeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="office-root min-h-screen bg-[#f6f3ec] text-[#1b1826]">
      <style dangerouslySetInnerHTML={{ __html: hideChrome }} />
      {children}
    </div>
  );
}
