import { useState } from 'react';
import { newsletter as styles } from '../lib/styles.js';
import cn from '../lib/cn.js';

export default function Newsletter({ className }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [msg, setMsg] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setMsg('Please enter a valid email');
      return;
    }
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      setStatus('success');
      setMsg('Thanks for subscribing!');
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMsg(err instanceof Error ? err.message : 'Something went wrong');
    }
  }

  return (
    <form className={cn(styles.newsletter, 'dr-h-48', 'p-r', className)} onSubmit={onSubmit}>
      {status === 'success' ? (
        <p className={cn(styles.success, 'uppercase')}>{msg}</p>
      ) : (
        <>
          <input
            className={cn(styles.input, 'w-auto grow')}
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === 'error') setStatus('idle');
            }}
            disabled={status === 'loading'}
            required
          />
          <button
            className={cn(styles.submit, 'cta')}
            type="submit"
            disabled={status === 'loading'}
          >
            <span className={styles.visible}>{status === 'loading' ? 'Sending...' : 'Subscribe'}</span>
            <span aria-hidden="true" className={styles.hidden}>
              {status === 'loading' ? 'Sending...' : 'Subscribe'}
            </span>
          </button>
        </>
      )}
      {status === 'error' && <p className={styles.error}>{msg}</p>}
    </form>
  );
}
