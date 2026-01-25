// src/app/page.tsx
'use client';

import { useState } from 'react';
import styles from './page.module.scss';

export default function Parquimetro() {
  const [valor, setValor] = useState<string>('');
  const [mostrarComprovante, setMostrarComprovante] = useState(false);

  const executarPagamento = () => {
    if (parseFloat(valor) > 0) setMostrarComprovante(true);
  };

  return (
    <main className={styles.container}> {/* 'main' ajuda na acessibilidade */}
      <h1 className={styles.title}>🅿️ Parquímetro Digital</h1>

      {!mostrarComprovante ? (
        <section aria-labelledby="entrada-titulo">
          <p id="entrada-titulo">Insira o valor para permanência:</p>
          <div className={styles.inputGroup}>
            <label htmlFor="valorInput">R$</label>
            <input 
              id="valorInput"
              type="number" 
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              placeholder="0,00"
              aria-required="true" // Melhoria de Acessibilidade
            />
          </div>
          <button 
            className={styles.btnConfirmar} 
            onClick={executarPagamento}
          >
            Confirmar Pagamento
          </button>
        </section>
      ) : (
        <section className={styles.comprovante} aria-live="polite">
          <h3>✅ Pagamento Confirmado</h3>
          <p>Valor Pago: <strong>R$ {parseFloat(valor).toFixed(2)}</strong></p>
          <button 
            className={styles.btnVoltar} 
            onClick={() => setMostrarComprovante(false)}
          >
            Nova Operação
          </button>
        </section>
      )}
    </main>
  );
}