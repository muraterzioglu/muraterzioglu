import { component$, useVisibleTask$ } from "@qwik.dev/core";
import {
  DocumentHeadTags,
  RouterOutlet,
  useQwikRouter,
} from "@qwik.dev/router";
import { PERSON_JSON_LD, SITE_CONFIG } from "~/data/profile";
import { initFirebaseAnalytics } from "~/lib/firebase";

import "./global.css";

const SERIALIZED_PERSON_JSON_LD = JSON.stringify(PERSON_JSON_LD);

export default component$(() => {
  useQwikRouter();

  // eslint-disable-next-line qwik/no-use-visible-task -- Firebase Analytics must initialize client-side on browser idle.
  useVisibleTask$(
    async () => {
      await initFirebaseAnalytics();
    },
    { strategy: "document-idle" },
  );

  return (
    <>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="color-scheme" content="dark" />
        <meta name="theme-color" content={SITE_CONFIG.themeColor} />
        <link rel="canonical" href={SITE_CONFIG.siteUrl} />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link
          rel="preload"
          href="/fonts/inter-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <DocumentHeadTags />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={SERIALIZED_PERSON_JSON_LD}
        />
      </head>
      <body>
        <RouterOutlet />
      </body>
    </>
  );
});
