import type { MdastPluginDefinition, PluginFactoryContext } from "satteri";
import { nameToEmoji } from "gemoji";

/**
 * `:shortcode:` to emoji, ported from remark-gemoji. Only rewrites text nodes,
 * so code spans and fenced code blocks are left alone.
 */
export const gemoji: (
  ctx: PluginFactoryContext,
) => MdastPluginDefinition = () => ({
  name: "gemoji",
  text: (node, ctx) => {
    if (!node.value.includes(":")) {
      return;
    }
    const replaced = node.value.replace(
      /:([a-z0-9_+-]+):/g,
      (match, name: string) => nameToEmoji[name] ?? match,
    );
    if (replaced !== node.value) {
      ctx.setField(node, "value", replaced);
    }
  },
});
