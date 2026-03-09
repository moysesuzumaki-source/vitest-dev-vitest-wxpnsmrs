import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

// CONEXÃO COM SEU BANCO
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export default function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [mensagem, setMensagem] = useState('');

  // Verifica se o usuário já está logado
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
  }, []);

  // FUNÇÃO DE LOGIN (Link Mágico)
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({ email });
    if (error) {
      setMensagem("Erro: " + error.message);
    } else {
      setMensagem("Verifique seu e-mail! Enviamos o link de acesso.");
    }
    setLoading(false);
  };

  // TELA DE LOGIN
  if (!user) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h1 style={styles.titulo}>Caderno Digital 🛡️</h1>
          <p style={styles.subtitulo}>Entre com seu e-mail para começar</p>
          <form onSubmit={handleLogin}>
            <input 
              type="email" 
              placeholder="seu@email.com" 
              style={styles.input} 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" style={styles.botao} disabled={loading}>
              {loading ? "Enviando..." : "Receber Link de Acesso"}
            </button>
          </form>
          {mensagem && <p style={styles.aviso}>{mensagem}</p>}
        </div>
      </div>
    );
  }

  // TELA INICIAL (DASHBOARD)
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.titulo}>Olá, Desbravador! 🏕️</h2>
        <p>Você está logado com: <b>{user.email}</b></p>
        <div style={styles.statsGrid}>
          <div style={styles.statBox}><b>0</b><br/>XP</div>
          <div style={styles.statBox}><b>0</b><br/>Moedas</div>
        </div>
        <button onClick={() => supabase.auth.signOut()} style={styles.botaoSair}>
          Sair do App
        </button>
      </div>
    </div>
  );
}

// ESTILOS SIMPLES (Para não precisar de arquivos extras)
const styles = {
  container: { height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f2f5', fontFamily: 'sans-serif' },
  card: { backgroundColor: 'white', padding: '40px', borderRadius: '20px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', textAlign: 'center', maxWidth: '400px', width: '90%' },
  titulo: { margin: '0 0 10px 0', color: '#1a1a1a' },
  subtitulo: { color: '#666', marginBottom: '20px' },
  input: { width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' },
  botao: { width: '100%', padding: '12px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: 'white', fontWeight: 'bold', cursor: 'pointer' },
  botaoSair: { marginTop: '20px', backgroundColor: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold' },
  aviso: { marginTop: '15px', fontSize: '14px', color: '#2563eb' },
  statsGrid: { display: 'flex', gap: '10px', marginTop: '20px' },
  statBox: { flex: 1, padding: '15px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }
};
