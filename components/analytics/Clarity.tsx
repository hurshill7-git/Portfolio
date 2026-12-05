import Script from "next/script";

/**
 * Microsoft Clarity: heatmaps, session recordings and traffic insights.
 * Dashboard: https://clarity.microsoft.com
 *
 * The project ID comes from NEXT_PUBLIC_CLARITY_ID, falling back to the
 * ID below. It is not a secret (it ships in the page source anyway).
 *
 * Only loads on the production deployment (VERCEL_ENV=production), so
 * localhost and Vercel preview builds never add test sessions to the data.
 * Clarity follows client-side route changes on its own.
 */
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "zo9fxp317w";

export function Clarity() {
  if (!CLARITY_ID || process.env.VERCEL_ENV !== "production") return null;

  return (
    <Script id="ms-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(CLARITY_ID)});`}
    </Script>
  );
}
