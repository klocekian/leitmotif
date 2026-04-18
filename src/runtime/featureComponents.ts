import { ComponentType } from 'react';

type ComponentModule = { [name: string]: ComponentType<any> };

const modules = import.meta.glob('../features/*/components/*.tsx', { eager: true }) as Record<
  string,
  ComponentModule
>;

// Build a lookup by feature id + component name.
const lookup = new Map<string, ComponentType<any>>();
for (const [path, mod] of Object.entries(modules)) {
  const match = path.match(/features\/([^/]+)\/components\/([^/]+)\.tsx$/);
  if (!match) continue;
  const [, featureId, componentName] = match;
  const exported: ComponentType<any> | undefined =
    (mod as any)[componentName] ?? (mod as any).default;
  if (exported) lookup.set(`${featureId}:${componentName}`, exported);
}

export function getFeatureComponent(
  featureId: string,
  componentName: string
): ComponentType<any> | null {
  return lookup.get(`${featureId}:${componentName}`) ?? null;
}
