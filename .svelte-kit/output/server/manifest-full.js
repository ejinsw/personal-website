export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["favicon.svg","models/astronaut.glb","resume.pdf"]),
	mimeTypes: {".svg":"image/svg+xml",".glb":"model/gltf-binary",".pdf":"application/pdf"},
	_: {
		client: {start:"_app/immutable/entry/start.Bd0ETpvI.js",app:"_app/immutable/entry/app.CGaFC3lJ.js",imports:["_app/immutable/entry/start.Bd0ETpvI.js","_app/immutable/chunks/B4DKirQC.js","_app/immutable/chunks/BlDfdJsU.js","_app/immutable/entry/app.CGaFC3lJ.js","_app/immutable/chunks/C1FmrZbK.js","_app/immutable/chunks/BlDfdJsU.js","_app/immutable/chunks/DVj33AsN.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
