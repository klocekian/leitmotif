import { ReactNode } from 'react';
import { useFeatures } from './useFeatures';
import { usePrototypeState } from './usePrototypeState';
import { getFeatureComponent } from './featureComponents';
import styles from '../shell/shell.module.css';

export interface SlotProps {
  id: string;
  placeholder?: ReactNode;
  max?: number | null;
}

export function Slot({ id, placeholder, max }: SlotProps) {
  const { getContributions } = useFeatures();
  const { state } = usePrototypeState();
  const contribs = getContributions(id);
  const capped = typeof max === 'number' ? contribs.slice(0, max) : contribs;

  const rendered = capped.map((c) => {
    const Component = getFeatureComponent(c.feature.id, c.component);
    const key = `${c.feature.id}:${c.component}`;
    if (!Component) {
      return (
        <div key={key} style={{ color: 'var(--destructive)', fontSize: 12 }}>
          Missing component: {c.feature.id}/{c.component}
        </div>
      );
    }
    return <Component key={key} />;
  });

  if (state.designMode) {
    return (
      <div className={styles.designOverlaySlot}>
        <span className={styles.designOverlayLabel}>
          slot: {id} · {capped.length ? capped.map((c) => c.feature.id).join(', ') : 'empty'}
        </span>
        {capped.length === 0 ? placeholder : rendered}
      </div>
    );
  }

  if (capped.length === 0) return <>{placeholder}</>;
  return <>{rendered}</>;
}
