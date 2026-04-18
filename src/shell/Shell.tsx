import { ReactNode } from 'react';
import AppNav from './AppNav';
import ControlBar from './ControlBar';
import ScenarioPlayer from './ScenarioPlayer';
import DesignModeOverlay from './DesignModeOverlay';
import { usePrototypeState } from '../runtime/usePrototypeState';
import styles from './shell.module.css';

export default function Shell({ children }: { children: ReactNode }) {
  const { state } = usePrototypeState();
  return (
    <div className={styles.layout}>
      <ControlBar />
      <AppNav />
      <main className={styles.main}>{children}</main>
      <ScenarioPlayer />
      {state.designMode && <DesignModeOverlay />}
    </div>
  );
}
