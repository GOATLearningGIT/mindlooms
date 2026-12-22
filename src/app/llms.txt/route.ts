import { faqs, platformModules } from "@/config/content";
import { contactInfo, site } from "@/config/site";

export const dynamic = "force-static";

/** /llms.txt — plain-language brief for AI answer engines (llmstxt.org format), built from site config. */
export function GET() {
  const u = (path: string) => `${site.url}${path}`;
  const body = `# ${site.name}

> ${site.description} Also known as: ${site.alternateNames.join(", ")}.

${site.name} is a technology, AI and design company headquartered in ${contactInfo.address.addressLocality}, ${contactInfo.address.addressRegion}, India. Tagline: "${site.tagline}"

## Products and services

- [Mindlooms Property — society management software](${u("/products/society-management")}): ${platformModules.map((m) => m.name.toLowerCase()).join(", ")}.
- [Mindlooms Real Estate product suite](${u("/products")}): Mindlooms Sales, Mindlooms Develop, Mindlooms Property and Mindlooms ERP.
- [Immersive 3D websites for real estate](${u("/experiences")}): interactive architectural models, virtual property tours and WebGL experiences.

## Company

- [About Mindlooms](${u("/about")})
- [Contact Mindlooms](${u("/contact")})

## FAQ

${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Official profiles

${contactInfo.socials.map((s) => `- [${s.label}](${s.href})`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
