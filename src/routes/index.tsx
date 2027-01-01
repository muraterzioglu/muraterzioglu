import { component$, Fragment } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { BrandMarkIcon } from "~/components/icons";
import { LinkCard } from "~/components/link-card";
import { SITE_CONFIG } from "~/data/profile";

export default component$(() => {
  const { author, footerLabel, links } = SITE_CONFIG;

  return (
    <div class="page-shell">
      <a href="#main" class="skip-link">
        Skip to main content
      </a>

      <main id="main" class="content">
        <div class="mark" aria-hidden="true">
          <BrandMarkIcon />
        </div>

        <h1 class="wordmark">
          murat<span class="wordmark-slash">/</span>codes
        </h1>

        <p class="tagline">
          A Dev(Opser) who loves to create and learn new things
          <span class="tagline-meta">
            <span class="tagline-line">
              🚀 {author.jobTitle} @{" "}
              <a
                href={author.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {author.companyName}
              </a>
            </span>
            <span class="tagline-line">
              🎓 {author.awsCertCount}x AWS{" "}
              <a
                href={author.credlyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Certified
              </a>
            </span>
          </span>
        </p>

        <nav class="links" aria-label="Profile links">
          {links.map((link) => (
            <Fragment key={link.id}>
              {link.dividerBefore ? (
                <div class="divider" role="separator" />
              ) : null}
              <LinkCard link={link} />
            </Fragment>
          ))}
        </nav>
      </main>

      <footer class="site-footer">{footerLabel}</footer>
    </div>
  );
});

export const head: DocumentHead = {
  title: SITE_CONFIG.title,
  meta: [
    {
      name: "description",
      content: SITE_CONFIG.description,
    },
    {
      name: "author",
      content: SITE_CONFIG.author.fullName,
    },
    // Open Graph Protocol (https://ogp.me/)
    {
      property: "og:title",
      content: SITE_CONFIG.title,
    },
    {
      property: "og:type",
      content: SITE_CONFIG.openGraph.type,
    },
    {
      property: "og:url",
      content: SITE_CONFIG.siteUrl,
    },
    {
      property: "og:site_name",
      content: SITE_CONFIG.siteName,
    },
    {
      property: "og:description",
      content: SITE_CONFIG.description,
    },
    {
      property: "og:locale",
      content: SITE_CONFIG.openGraph.locale,
    },
    {
      property: "og:image",
      content: SITE_CONFIG.openGraph.imageUrl,
    },
    {
      property: "og:image:url",
      content: SITE_CONFIG.openGraph.imageUrl,
    },
    {
      property: "og:image:secure_url",
      content: SITE_CONFIG.openGraph.imageUrl,
    },
    {
      property: "og:image:type",
      content: SITE_CONFIG.openGraph.imageType,
    },
    {
      property: "og:image:width",
      content: SITE_CONFIG.openGraph.imageWidth,
    },
    {
      property: "og:image:height",
      content: SITE_CONFIG.openGraph.imageHeight,
    },
    {
      property: "og:image:alt",
      content: SITE_CONFIG.openGraph.imageAlt,
    },
    // Open Graph Profile Namespace (https://ogp.me/#type_profile)
    {
      property: "profile:first_name",
      content: SITE_CONFIG.author.firstName,
    },
    {
      property: "profile:last_name",
      content: SITE_CONFIG.author.lastName,
    },
    {
      property: "profile:username",
      content: SITE_CONFIG.author.username,
    },
    // Twitter / X Card
    {
      name: "twitter:card",
      content: SITE_CONFIG.twitter.card,
    },
    {
      name: "twitter:site",
      content: SITE_CONFIG.twitter.handle,
    },
    {
      name: "twitter:creator",
      content: SITE_CONFIG.twitter.handle,
    },
    {
      name: "twitter:title",
      content: SITE_CONFIG.title,
    },
    {
      name: "twitter:description",
      content: SITE_CONFIG.description,
    },
    {
      name: "twitter:image",
      content: SITE_CONFIG.openGraph.imageUrl,
    },
    {
      name: "twitter:image:alt",
      content: SITE_CONFIG.openGraph.imageAlt,
    },
  ],
};
