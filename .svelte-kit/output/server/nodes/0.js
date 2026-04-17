

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export const universal = {
  "prerender": true,
  "ssr": false
};
export const universal_id = "src/routes/+layout.ts";
export const imports = ["_app/immutable/nodes/0.DYkutSf7.js","_app/immutable/chunks/BlDfdJsU.js","_app/immutable/chunks/DVj33AsN.js","_app/immutable/chunks/DGI0vLAp.js"];
export const stylesheets = ["_app/immutable/assets/0.C4M70HEI.css"];
export const fonts = [];
