const baseUrl = "https://www.kdconeclarion.com";

const routes = [
  { path: "", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/products", priority: 0.8 },
  { path: "/infrastructure", priority: 0.8 },
  { path: "/innovation", priority: 0.8 },
  { path: "/contact-us", priority: 0.7 },
];

export default function sitemap() {
  const lastModified = new Date();

  return routes.map(({ path, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
