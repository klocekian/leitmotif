export function DesignSystemPreview() {
  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 48 }}>
      <h1>Design System Preview</h1>

      {/* ─── Color Tokens ─── */}
      <section>
        <h2>Brand Blue Scale</h2>
        <div style={{ display: 'flex', gap: 4 }}>
          {['50','100','200','300','400','500','600','700','800','900','950'].map(s => (
            <div key={s} style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ height: 48, borderRadius: 'var(--radius-md)', background: `var(--blue-${s})` }} />
              <small className="text-muted" style={{ fontSize: 10 }}>{s}</small>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Design Mode Magenta Scale</h2>
        <div style={{ display: 'flex', gap: 4 }}>
          {['50','100','200','300','400','500','600','700','800','900','950'].map(s => (
            <div key={s} style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ height: 48, borderRadius: 'var(--radius-md)', background: `var(--magenta-${s})` }} />
              <small className="text-muted" style={{ fontSize: 10 }}>{s}</small>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Semantic Colors</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {[
            ['Primary', '--primary', '--primary-foreground'],
            ['Secondary', '--secondary', '--secondary-foreground'],
            ['Accent', '--accent', '--accent-foreground'],
            ['Muted', '--muted', '--muted-foreground'],
            ['Destructive', '--destructive', '--primary-foreground'],
            ['Design', '--design', '--design-foreground'],
            ['Card', '--card', '--card-foreground'],
            ['Background', '--background', '--foreground'],
          ].map(([label, bg, fg]) => (
            <div
              key={label}
              style={{
                background: `var(${bg})`,
                color: `var(${fg})`,
                padding: 16,
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border)',
                fontSize: 13,
              }}
            >
              <strong>{label}</strong>
              <div style={{ opacity: 0.7, fontSize: 11, marginTop: 4 }}>{bg}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Buttons ─── */}
      <section>
        <h2>Buttons</h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <button className="btn btn-primary">Primary</button>
          <button className="btn btn-secondary">Secondary</button>
          <button className="btn btn-destructive">Destructive</button>
          <button className="btn btn-outline">Outline</button>
          <button className="btn btn-ghost">Ghost</button>
          <button className="btn btn-link">Link</button>
          <button className="btn btn-design">Design</button>
          <button className="btn btn-design-outline">Design Outline</button>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 12, alignItems: 'center' }}>
          <button className="btn btn-primary btn-sm">Small</button>
          <button className="btn btn-primary">Default</button>
          <button className="btn btn-primary btn-lg">Large</button>
          <button className="btn btn-primary" disabled>Disabled</button>
        </div>
      </section>

      {/* ─── Badges ─── */}
      <section>
        <h2>Badges</h2>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="badge badge-primary">Primary</span>
          <span className="badge badge-secondary">Secondary</span>
          <span className="badge badge-destructive">Destructive</span>
          <span className="badge badge-outline">Outline</span>
          <span className="design-badge">Canned</span>
          <span className="design-badge">Mock</span>
        </div>
      </section>

      {/* ─── Inputs ─── */}
      <section>
        <h2>Form Controls</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 400 }}>
          <div>
            <label className="label" style={{ display: 'block', marginBottom: 4 }}>Label</label>
            <input className="input" placeholder="Type something..." />
          </div>
          <div>
            <label className="label" style={{ display: 'block', marginBottom: 4 }}>Select</label>
            <select className="select">
              <option>Option one</option>
              <option>Option two</option>
              <option>Option three</option>
            </select>
          </div>
          <div>
            <label className="label" style={{ display: 'block', marginBottom: 4 }}>Textarea</label>
            <textarea className="textarea" placeholder="Write more here..." />
          </div>
        </div>
      </section>

      {/* ─── Card ─── */}
      <section>
        <h2>Card</h2>
        <div className="card" style={{ maxWidth: 400 }}>
          <div className="card-header">
            <div className="card-title">Card Title</div>
            <div className="card-description">A short description of what this card is about.</div>
          </div>
          <div className="card-content">
            <p>Card content goes here. This demonstrates the card component with proper spacing and colors.</p>
          </div>
          <div className="card-footer" style={{ gap: 8 }}>
            <button className="btn btn-primary btn-sm">Save</button>
            <button className="btn btn-ghost btn-sm">Cancel</button>
          </div>
        </div>
      </section>

      {/* ─── Table ─── */}
      <section>
        <h2>Table</h2>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Alice Johnson</td>
                <td>alice@example.com</td>
                <td><span className="badge badge-primary">Active</span></td>
              </tr>
              <tr>
                <td>Bob Smith</td>
                <td>bob@example.com</td>
                <td><span className="badge badge-secondary">Pending</span></td>
              </tr>
              <tr>
                <td>Carol White</td>
                <td>carol@example.com</td>
                <td><span className="badge badge-destructive">Inactive</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ─── Tabs ─── */}
      <section>
        <h2>Tabs</h2>
        <div className="tabs-list">
          <button className="tabs-trigger active">Overview</button>
          <button className="tabs-trigger">Analytics</button>
          <button className="tabs-trigger">Settings</button>
        </div>
      </section>

      {/* ─── Alert ─── */}
      <section>
        <h2>Alerts</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 500 }}>
          <div className="alert">
            <div>
              <div className="alert-title">Default Alert</div>
              <div className="alert-description">This is an informational alert message.</div>
            </div>
          </div>
          <div className="alert alert-destructive">
            <div>
              <div className="alert-title">Error</div>
              <div className="alert-description">Something went wrong. Please try again.</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Progress & Skeleton ─── */}
      <section>
        <h2>Progress &amp; Loading</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 400 }}>
          <div>
            <small className="text-muted">Progress (65%)</small>
            <div className="progress" style={{ marginTop: 4 }}>
              <div className="progress-indicator" style={{ width: '65%' }} />
            </div>
          </div>
          <div>
            <small className="text-muted">Skeleton loading</small>
            <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
              <div className="skeleton" style={{ width: 48, height: 48, borderRadius: 9999 }} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div className="skeleton" style={{ height: 14, width: '60%' }} />
                <div className="skeleton" style={{ height: 14, width: '80%' }} />
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span className="text-muted">Spinner:</span>
            <span className="spinner spinner-sm" />
            <span className="spinner" />
            <span className="spinner spinner-lg" />
          </div>
        </div>
      </section>

      {/* ─── Avatars ─── */}
      <section>
        <h2>Avatars</h2>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div className="avatar avatar-sm"><span className="avatar-fallback">S</span></div>
          <div className="avatar"><span className="avatar-fallback">MD</span></div>
          <div className="avatar avatar-lg"><span className="avatar-fallback">LG</span></div>
        </div>
      </section>

      {/* ─── Misc ─── */}
      <section>
        <h2>Misc</h2>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <span className="text-muted">Kbd:</span>
          <span className="kbd">⌘</span>
          <span className="kbd">K</span>
          <span style={{ margin: '0 8px' }} className="separator separator-vertical" />
          <span className="text-muted">Design dot:</span>
          <span className="design-dot" />
        </div>
      </section>

      {/* ─── Design Mode ─── */}
      <section>
        <h2 className="text-design">Design Mode Components</h2>

        <div className="design-banner" style={{ borderRadius: 'var(--radius-lg)', marginBottom: 16 }}>
          <span className="design-dot" />
          Design Mode Active — Prototype UI elements are highlighted
        </div>

        <div className="design-slot" style={{ marginBottom: 16 }}>
          <span className="design-label">slot:ai-recommendations</span>
          <div style={{ padding: '24px 16px', textAlign: 'center' }}>
            <span className="text-muted">This slot is empty — a feature can be injected here</span>
          </div>
        </div>

        <div className="design-slot" style={{ marginBottom: 16 }}>
          <span className="design-label">slot:contact-insights</span>
          <div className="card" style={{ margin: 8 }}>
            <div className="card-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div className="card-title">AI Contact Insights</div>
                <span className="design-badge">Mock</span>
              </div>
              <div className="card-description">Injected component with mock data</div>
            </div>
            <div className="card-content">
              <p className="text-muted">This card is inside a design-mode slot, showing how injected features look during prototyping.</p>
            </div>
          </div>
        </div>

        <div className="design-overlay card" style={{ maxWidth: 300, padding: 16, marginBottom: 16 }}>
          <strong>Overlay tint</strong>
          <p className="text-muted" style={{ fontSize: 13, marginTop: 4 }}>
            This card has a magenta overlay to indicate it's a design-mode element.
          </p>
        </div>
      </section>

      {/* ─── Typography ─── */}
      <section>
        <h2>Typography</h2>
        <h1>Heading 1</h1>
        <h2>Heading 2</h2>
        <h3>Heading 3</h3>
        <h4>Heading 4</h4>
        <p>Body text — The quick brown fox jumps over the lazy dog. This paragraph demonstrates the default body text styling with proper line height and color.</p>
        <p className="text-muted">Muted text for secondary information.</p>
        <p><small>Small text for fine print and captions.</small></p>
        <p><code>Monospace code inline</code></p>
      </section>

      {/* ─── Radius ─── */}
      <section>
        <h2>Border Radius</h2>
        <div style={{ display: 'flex', gap: 12, alignItems: 'end' }}>
          {['sm','md','lg','xl','2xl','full'].map(r => (
            <div key={r} style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  background: 'var(--primary)',
                  borderRadius: `var(--radius-${r === 'full' ? '' : ''}${r})`,
                }}
                className={`rounded-${r}`}
              />
              <small className="text-muted" style={{ fontSize: 10 }}>{r}</small>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Shadows ─── */}
      <section style={{ marginBottom: 48 }}>
        <h2>Shadows</h2>
        <div style={{ display: 'flex', gap: 24 }}>
          {['sm','','md','lg'].map(s => (
            <div
              key={s || 'default'}
              className={`shadow${s ? `-${s}` : ''}`}
              style={{
                width: 80,
                height: 80,
                background: 'var(--card)',
                borderRadius: 'var(--radius-lg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 12,
              }}
            >
              {s || 'default'}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
