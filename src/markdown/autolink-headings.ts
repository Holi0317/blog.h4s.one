import type { HastPluginDefinition, PluginFactoryContext } from "satteri";
import Slugger from "github-slugger";

/**
 * Give every heading an id and wrap its content in a link to itself, ported
 * from rehype-slug + rehype-autolink-headings (behavior: "wrap"). Headings that
 * already carry an id (e.g. `## Heading {#custom-id}` with the Sätteri
 * `attributes` feature enabled) keep it.
 */
export const autolinkHeadings: (
  ctx: PluginFactoryContext,
) => HastPluginDefinition = () => {
  const slugger = new Slugger();
  return {
    name: "autolink-headings",
    element: {
      filter: ["h1", "h2", "h3", "h4", "h5", "h6"],
      visit(node, ctx) {
        const existing = node.properties?.id;
        const text = ctx.textContent(node);
        const slug =
          typeof existing === "string" ? existing : slugger.slug(text);
        if (typeof existing !== "string") {
          ctx.setProperty(node, "id", slug);
        }
        ctx.setField(node, "children", [
          {
            type: "element",
            tagName: "a",
            properties: { href: `#${slug}` },
            children: node.children,
          },
        ]);
      },
    },
  };
};
