'use client';
import { useState } from 'react';
import { useApp } from '@/components/providers';
import { Reveal, Icon } from '@/components/ui';

const FAQ = [
  ['q1', 'a1'], ['q2', 'a2'], ['q3', 'a3'], ['q4', 'a4'], ['q5', 'a5'],
];

export default function ContactPage() {
  const { t } = useApp();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState({});
  const [open, setOpen] = useState('q1');

  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (!form.name.trim()) x.name = t('co.required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) x.email = t('co.badEmail');
    if (!form.message.trim()) x.message = t('co.required');
    setErr(x);
    if (Object.keys(x).length) return;
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      <div className="wrap page-head">
        <h1 className="display">{t('contact.title')}</h1>
        <p className="sub">{t('contact.sub')}</p>
      </div>
      <div className="wrap contact-layout">
        <div>
          <h2 style={{ fontSize: 16, marginBottom: 16 }}>{t('contact.form')}</h2>
          {sent ? (
            <div className="info-card">
              <p>{t('contact.sent')}</p>
              <button className="btn btn-ghost btn-sm" style={{ marginTop: 14 }} onClick={() => setSent(false)}>{t('contact.form')}</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="form-grid">
                <label className="field">
                  <span>{t('contact.name')}</span>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!err.name} />
                  {err.name && <span className="err">{err.name}</span>}
                </label>
                <label className="field">
                  <span>{t('contact.email')}</span>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={!!err.email} />
                  {err.email && <span className="err">{err.email}</span>}
                </label>
                <label className="field full">
                  <span>{t('contact.subject')}</span>
                  <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                </label>
                <label className="field full">
                  <span>{t('contact.message')}</span>
                  <textarea rows="6" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} aria-invalid={!!err.message} />
                  {err.message && <span className="err">{err.message}</span>}
                </label>
              </div>
              <div style={{ marginTop: 16 }}>
                <button className="btn" type="submit">{t('contact.send')}</button>
              </div>
            </form>
          )}

          <div id="faq" style={{ marginTop: 56 }}>
            <h2 style={{ fontSize: 16, marginBottom: 10 }}>{t('contact.faq')}</h2>
            <div className="accordion">
              {FAQ.map(([q, a]) => (
                <div className="acc-item faq-item" key={q} data-open={open === q ? 'true' : 'false'}>
                  <button className="acc-head" onClick={() => setOpen(open === q ? null : q)} aria-expanded={open === q}>
                    <span>{t(`contact.${q}`)}</span>
                    <Icon name="plus" size={14} />
                  </button>
                  {open === q && <div className="acc-body">{t(`contact.${a}`)}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside>
          <Reveal>
            <div className="info-card">
              <h3>{t('contact.reach')}</h3>
              <div className="reach-list">
                <a href="https://wa.me/201000000000" target="_blank" rel="noreferrer"><span>{t('contact.whatsapp')}</span><span dir="ltr" className="muted">+20 100 000 0000</span></a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer"><span>{t('contact.instagram')}</span><span className="muted">@raml.cairo</span></a>
                <a href="mailto:hello@raml.example"><span>{t('contact.email2')}</span><span className="muted" dir="ltr">hello@raml.example</span></a>
              </div>
              <p className="muted" style={{ fontSize: 12.5, marginTop: 14 }}>{t('contact.hours')}</p>
              <p className="muted" style={{ fontSize: 12.5 }}>26 Brazil St, Zamalek, Cairo</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="pay-note" style={{ marginTop: 14 }}>
              <Icon name="info" size={16} />
              <span>{t('foot.demo')}</span>
            </div>
          </Reveal>
        </aside>
      </div>
    </>
  );
}
