export function routeFromHash(hash) {
  const clean = hash.replace(/^#/, '').split('?')[0].replace(/^\/+|\/+$/g, '');
  return clean ? '/' + clean : '/';
}
export function filterProjects(projects, category, query) {
  const term = query.trim().toLowerCase();
  return projects.filter(p => (category === 'All' || p.category === category) && [p.title,p.summary,p.category,...p.stack].join(' ').toLowerCase().includes(term));
}
