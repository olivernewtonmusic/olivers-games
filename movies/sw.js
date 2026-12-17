// Service worker for the movie proxy. It only looks after /movies/, so the
// site's offline worker (/offline-worker.js) keeps handling everything else.
importScripts("/movies/lib/controller.sw.js");

addEventListener("fetch", (event) => {
	if ($scramjetController.shouldRoute(event)) {
		event.respondWith($scramjetController.route(event));
	}
});
