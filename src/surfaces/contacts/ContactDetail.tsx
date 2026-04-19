import { useParams } from 'react-router-dom';
import { useData } from '../../runtime/useData';
import { Slot } from '../../runtime/Slot';
import { useMockLLM } from '../../llm/useMockLLM';
import { useState } from 'react';
import styles from '../surfaces.module.css';

interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  company: string | null;
  title: string | null;
  email?: string;
  score: number | null;
  tags?: string[];
}

export function ContactDetail() {
  const { id } = useParams();
  const { data } = useData<{ items: Contact[] }>('contacts');
  const contact = data?.items.find((c) => c.id === id) ?? null;
  const llm = useMockLLM({ conversationId: `contact:${id}`, surface: 'Contact Detail' });
  const [draft, setDraft] = useState('');

  if (!contact) {
    return (
      <section className={styles.page}>
        <h1>Contact not found</h1>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <div className={styles.pageHeader}>
        <h1>
          {contact.firstName} {contact.lastName}
        </h1>
        <span style={{ color: 'var(--muted-foreground)' }}>score {contact.score ?? '—'}</span>
      </div>

      <div className={styles.twoCol}>
        <div className={styles.card}>
          <h3>Overview</h3>
          <dl>
            <dt>Company</dt>
            <dd>{contact.company ?? '—'}</dd>
            <dt>Title</dt>
            <dd>{contact.title ?? '—'}</dd>
            <dt>Email</dt>
            <dd>{contact.email ?? '—'}</dd>
            <dt>Tags</dt>
            <dd>{(contact.tags ?? []).join(', ') || '—'}</dd>
          </dl>

          <h3 style={{ marginTop: 16 }}>Ask the assistant</h3>
          <div className={styles.chatBox}>
            {llm.messages.length === 0 && (
              <div style={{ color: 'var(--muted-foreground)', fontSize: 12 }}>
                No conversation yet. Ask anything about this contact.
              </div>
            )}
            {llm.messages.map((m, i) => (
              <div
                key={i}
                className={`${styles.chatMessage} ${
                  m.role === 'user' ? styles.chatUser : styles.chatAssistant
                }`}
              >
                {m.content}
              </div>
            ))}
          </div>
          <div className={styles.chatInput}>
            <input
              className={styles.input}
              placeholder="Ask something..."
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && draft.trim()) {
                  llm.send(draft.trim());
                  setDraft('');
                }
              }}
            />
            <button
              className={styles.primaryBtn}
              onClick={() => {
                if (!draft.trim()) return;
                llm.send(draft.trim());
                setDraft('');
              }}
              disabled={llm.isStreaming}
            >
              Send
            </button>
          </div>
        </div>

        <aside>
          <Slot
            id="contact-detail:sidebar-panel"
            placeholder={
              <div className={styles.card} style={{ color: 'var(--muted-foreground)' }}>
                No sidebar panels active.
              </div>
            }
          />
        </aside>
      </div>
    </section>
  );
}
