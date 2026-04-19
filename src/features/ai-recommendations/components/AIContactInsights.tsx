export function AIContactInsights() {
  return (
    <div
      style={{
        background: 'var(--card)',
        border: '1px solid var(--magenta-200)',
        borderLeft: '3px solid var(--magenta-400)',
        borderRadius: 10,
        padding: 14,
      }}
    >
      <div style={{ fontSize: 11, color: 'var(--magenta-500)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>AI Insights</div>
      <h4 style={{ margin: '6px 0' }}>Likely next move</h4>
      <p style={{ color: 'var(--muted-foreground)', fontSize: 13 }}>
        Based on recent activity and deal momentum, this contact is a strong candidate for a
        follow-up this week.
      </p>
    </div>
  );
}
