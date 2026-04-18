import { ReactNode } from 'react';
import { useFeatures } from './useFeatures';

export function FeatureGate({ feature, children, fallback = null }: {
  feature: string;
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const { isActive } = useFeatures();
  return <>{isActive(feature) ? children : fallback}</>;
}
