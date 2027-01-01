import { component$ } from "@qwik.dev/core";
import type { ProfileLink } from "~/data/profile";
import { ArrowRightIcon, SocialIcon } from "./icons";

export interface LinkCardProps {
  readonly link: ProfileLink;
}

export const LinkCard = component$<LinkCardProps>(({ link }) => {
  const externalAttrs = link.external
    ? ({ target: "_blank", rel: "noopener noreferrer" } as const)
    : {};

  return (
    <a
      href={link.href}
      class={link.featured ? "link-card featured" : "link-card"}
      {...externalAttrs}
    >
      <SocialIcon name={link.icon} />
      <span class="link-label">{link.label}</span>
      <ArrowRightIcon />
    </a>
  );
});
