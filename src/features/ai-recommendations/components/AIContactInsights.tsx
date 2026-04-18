export function AIContactInsights() {
  return (
    <div
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        padding: 14,
      }}
    >
      <div style={{ fontSize: 11, color: 'var(--accent-2)', fontWeight: 600 }}>AI Insights</div>
      <h4 style={{ margin: '6px 0' }}>Likely next move</h4>
      <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>
        Based on recent activity and deal momentum, this contact is a strong candidate for a
        follow-up this week.
      </p>
    </div>
  );
}
