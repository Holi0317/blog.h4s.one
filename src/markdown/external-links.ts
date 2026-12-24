import type { HastPluginDefinition, PluginFactoryContext } from "satteri";

/**
 * Absolute http(s) links open in a new tab, ported from rehype-external-links.
 */
export const externalLinks: (
  ctx: PluginFactoryContext,
) => HastPluginDefinition = () => ({
  name: "external-links",
  element: {
    filter: ["a"],
    visit(node, ctx) {
      const href = node.properties?.href;
      if (typeof href === "string" && /^https?:\/\//.test(href)) {
        ctx.setProperty(node, "target", "_blank");
        ctx.setProperty(node, "rel", ["nofollow", "noopener"]);
      }
    },
  },
});
