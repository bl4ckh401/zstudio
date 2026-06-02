export function resolvePagePath(page: string) {
  return `app/${page}/page.tsx`;
}

export function resolveComponentPath(page: string, name: string) {
  return `components/${page}/${name}.tsx`;
}

export function resolveLibPath(domain: string, name: string) {
  return `lib/${domain}/${name}.ts`;
}