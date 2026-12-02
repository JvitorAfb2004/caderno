import { useRef, useState } from 'react';
import { useProgress } from '../lib/progress';
import { Icon } from '../components/Icon';

export function DataPanel() {
  const { state, importState, reset } = useProgress();
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null);

  const download = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `caderno-progresso-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const upload = async (file: File | undefined) => {
    if (!file) return;
    const text = await file.text();
    const result = importState(text);
    setMessage(
      result.ok
        ? { tone: 'ok', text: 'Progresso restaurado.' }
        : { tone: 'error', text: result.error ?? 'Não foi possível importar.' },
    );
    if (fileRef.current) fileRef.current.value = '';
  };

  const confirmReset = () => {
    if (window.confirm('Apagar todo o progresso e as anotações deste aparelho?')) {
      reset();
      setMessage({ tone: 'ok', text: 'Progresso apagado.' });
    }
  };

  return (
    <section className="data-panel">
      <h2>Seus dados</h2>
      <p className="muted">
        Tudo fica no seu navegador, sem conta e sem servidor. Faça um backup antes de trocar de
        aparelho.
      </p>
      <div className="data-actions">
        <button className="btn-ghost" onClick={download}>
          <Icon name="download" size={16} /> Exportar progresso
        </button>
        <button className="btn-ghost" onClick={() => fileRef.current?.click()}>
          <Icon name="upload" size={16} /> Importar
        </button>
        <button className="btn-ghost danger" onClick={confirmReset}>
          Apagar tudo
        </button>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        hidden
        onChange={(event) => void upload(event.target.files?.[0])}
      />
      {message && (
        <p className={`data-message ${message.tone}`} role="status">
          {message.text}
        </p>
      )}
    </section>
  );
}
