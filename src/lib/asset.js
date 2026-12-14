// Prefix a public-folder path with the site's base URL, so it also works when the site
// is served from a sub-path such as /abanob-portfolio/ (GitHub Pages project sites).
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
