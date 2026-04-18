import { useScenario } from '../runtime/useScenario';
import styles from './shell.module.css';

export default function ScenarioPlayer() {
  const { scenario, currentStep, stepIndex, totalSteps, advance, retreat, exit } = useScenario();
  if (!scenario || !currentStep) return null;

  const cannedActive = !!currentStep.cannedResponse;

  return (
    <footer className={styles.scenarioPlayer}>
      <strong>{scenario.label}</strong>
      <span className={styles.controlLabel}>
        step {stepIndex + 1} / {totalSteps}
      </span>
      {cannedActive && <span className={styles.cannedBadge}>Canned AI response</span>}
      <span className={styles.scenarioAnnotation}>{currentStep.annotation}</span>
      <button className={styles.pill} onClick={retreat}>
        Prev
      </button>
      <button className={styles.pill} onClick={advance}>
        Next
      </button>
      <button className={styles.pill} onClick={exit}>
        Exit
      </button>
    </footer>
  );
}
