import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { PageTransition } from "../components/site/PageTransition";
import { Cursor } from "../components/site/Cursor";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Vantarra Technologies — Web Development, Custom Software & Cybersecurity" },
      {
        name: "description",
        content:
          "Vantarra Technologies is a premium web development and software company building fast websites, custom web & mobile apps, e-commerce, SaaS, AI, and cybersecurity solutions for growing businesses worldwide.",
      },
      {
        name: "keywords",
        content:
          "web development company, website design, custom software development, mobile app development, SaaS development, e-commerce development, cybersecurity services, penetration testing, cloud solutions, AI development, UI/UX design, digital marketing agency, SEO services, Next.js developers, React development, enterprise software, ERP, CRM, Vantarra, Vantarra Technologies",
      },
      { name: "author", content: "Vantarra Technologies" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "googlebot", content: "index, follow" },
      { name: "theme-color", content: "#2563EB" },
      { property: "og:site_name", content: "Vantarra Technologies" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@vantarra" },
      { name: "twitter:creator", content: "@vantarra" },
      { property: "og:title", content: "Vantarra Technologies — Web Development, Custom Software & Cybersecurity" },
      { name: "twitter:title", content: "Vantarra Technologies — Web Development, Custom Software & Cybersecurity" },
      { name: "description", content: "Vantarra Digital Craft is a premium website showcasing Vantarra Technologies' software development and digital solutions." },
      { property: "og:description", content: "Vantarra Digital Craft is a premium website showcasing Vantarra Technologies' software development and digital solutions." },
      { name: "twitter:description", content: "Vantarra Digital Craft is a premium website showcasing Vantarra Technologies' software development and digital solutions." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/d5532f3f-5f67-459d-992a-c4f23160e7ce/id-preview-e68ca5b7--e0de7e48-0c63-423c-bd37-fa66f3f61946.lovable.app-1783085542550.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/d5532f3f-5f67-459d-992a-c4f23160e7ce/id-preview-e68ca5b7--e0de7e48-0c63-423c-bd37-fa66f3f61946.lovable.app-1783085542550.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Vantarra Technologies",
          url: "https://vantarra.com",
          logo: "https://vantarra.com/favicon.ico",
          description:
            "Premium web development, custom software, mobile app, and cybersecurity company helping businesses launch and scale digital products.",
          sameAs: [
            "https://www.linkedin.com/company/vantarra",
            "https://twitter.com/vantarra",
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* PageTransition wraps <Outlet /> for smooth cross-fades between routes. */}
      <PageTransition />
      <Cursor />
    </QueryClientProvider>
  );
}

