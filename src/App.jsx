import { useState, useEffect } from "react";

const API_URL = "https://localhost:7170/api/Tarefa";

const PRIORIDADE = { 0: "Baixa", 1: "Média", 2: "Alta" };
const PRIORIDADE_COR = {
  0: { bg: "var(--color-background-success)", text: "var(--color-text-success)" },
  1: { bg: "var(--color-background-warning)", text: "var(--color-text-warning)" },
  2: { bg: "var(--color-background-danger)", text: "var(--color-text-danger)" },
};

const formatDate = (iso) => {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("pt-BR");
};

const toInputDate = (iso) => {
  if (!iso) return "";
  return iso.slice(0, 10);
};

function Badge({ prioridade }) {
  const cor = PRIORIDADE_COR[prioridade] || PRIORIDADE_COR[0];
  return (
    <span style={{
      fontSize: 11, fontWeight: 500, padding: "2px 8px",
      borderRadius: "var(--border-radius-md)",
      background: cor.bg, color: cor.text,
    }}>
      {PRIORIDADE[prioridade] ?? "—"}
    </span>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 100,
      background: "rgba(0,0,0,0.35)",
      display: "flex", alignItems: "center", justifyContent: "center",
    }} onClick={onClose}>
      <div style={{
        background: "var(--color-background-primary)",
        border: "0.5px solid var(--color-border-secondary)",
        borderRadius: "var(--border-radius-lg)",
        padding: "1.5rem", width: "100%", maxWidth: 480,
        boxSizing: "border-box",
      }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 500 }}>{title}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "var(--color-text-secondary)", lineHeight: 1 }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function TarefaForm({ inicial, onSalvar, onCancelar }) {
  const [form, setForm] = useState({
    titulo: inicial?.titulo || "",
    descricao: inicial?.descricao || "",
    prioridade: inicial?.prioridade ?? 0,
    dataLimite: toInputDate(inicial?.dataLimite) || "",
    concluida: inicial?.concluida || false,
  });
  const [erro, setErro] = useState("");

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.titulo.trim()) { setErro("Título é obrigatório."); return; }
    if (!form.dataLimite) { setErro("Data limite é obrigatória."); return; }
    setErro("");
    onSalvar({ ...form, prioridade: Number(form.prioridade) });
  };

  const label = { fontSize: 13, color: "var(--color-text-secondary)", display: "block", marginBottom: 4, marginTop: 12 };

  return (
    <div>
      {erro && <p style={{ color: "var(--color-text-danger)", fontSize: 13, marginBottom: 8 }}>{erro}</p>}
      <label style={label}>Título</label>
      <input value={form.titulo} onChange={e => set("titulo", e.target.value)} placeholder="Nome da tarefa" style={{ width: "100%", boxSizing: "border-box" }} />

      <label style={label}>Descrição</label>
      <textarea value={form.descricao} onChange={e => set("descricao", e.target.value)} placeholder="Descrição opcional" rows={3} style={{ width: "100%", boxSizing: "border-box", resize: "vertical", fontFamily: "inherit", fontSize: 14, padding: "8px 10px", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-md)", background: "var(--color-background-primary)", color: "var(--color-text-primary)" }} />

      <label style={label}>Prioridade</label>
      <select value={form.prioridade} onChange={e => set("prioridade", e.target.value)} style={{ width: "100%", boxSizing: "border-box" }}>
        <option value={0}>Baixa</option>
        <option value={1}>Média</option>
        <option value={2}>Alta</option>
      </select>

      <label style={label}>Data limite</label>
      <input type="date" value={form.dataLimite} onChange={e => set("dataLimite", e.target.value)} style={{ width: "100%", boxSizing: "border-box" }} />

      {inicial && (
        <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8 }}>
          <input type="checkbox" id="concluida" checked={form.concluida} onChange={e => set("concluida", e.target.checked)} />
          <label htmlFor="concluida" style={{ fontSize: 14, color: "var(--color-text-primary)" }}>Concluída</label>
        </div>
      )}

      <div style={{ display: "flex", gap: 8, marginTop: 20, justifyContent: "flex-end" }}>
        <button onClick={onCancelar}>Cancelar</button>
        <button onClick={handleSubmit} style={{ background: "var(--color-background-primary)", borderColor: "var(--color-border-primary)" }}>
          {inicial ? "Salvar" : "Criar tarefa"}
        </button>
      </div>
    </div>
  );
}

function TarefaCard({ tarefa, onEditar, onRemover, onToggle }) {
  const atrasada = !tarefa.concluida && new Date(tarefa.dataLimite) < new Date();

  return (
    <div style={{
      background: "var(--color-background-primary)",
      border: atrasada ? "0.5px solid var(--color-border-danger)" : "0.5px solid var(--color-border-tertiary)",
      borderRadius: "var(--border-radius-lg)",
      padding: "1rem 1.25rem",
      opacity: tarefa.concluida ? 0.6 : 1,
      transition: "opacity 0.2s",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 10, flex: 1, minWidth: 0 }}>
          <input type="checkbox" checked={tarefa.concluida} onChange={() => onToggle(tarefa)}
            style={{ marginTop: 3, flexShrink: 0, cursor: "pointer" }} />
          <div style={{ minWidth: 0 }}>
            <p style={{
              margin: 0, fontWeight: 500, fontSize: 15,
              textDecoration: tarefa.concluida ? "line-through" : "none",
              color: "var(--color-text-primary)",
              wordBreak: "break-word",
            }}>{tarefa.titulo}</p>
            {tarefa.descricao && (
              <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--color-text-secondary)", wordBreak: "break-word" }}>{tarefa.descricao}</p>
            )}
          </div>
        </div>
        <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
          <button onClick={() => onEditar(tarefa)} style={{ padding: "4px 8px", fontSize: 13 }}>Editar</button>
          <button onClick={() => onRemover(tarefa.id)} style={{ padding: "4px 8px", fontSize: 13, color: "var(--color-text-danger)", borderColor: "var(--color-border-danger)" }}>Remover</button>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 10 }}>
        <Badge prioridade={tarefa.prioridade} />
        <span style={{ fontSize: 12, color: atrasada ? "var(--color-text-danger)" : "var(--color-text-secondary)" }}>
          {atrasada ? "Atrasada · " : ""}{formatDate(tarefa.dataLimite)}
        </span>
      </div>
    </div>
  );
}

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [aba, setAba] = useState("todas");
  const [modalCriar, setModalCriar] = useState(false);
  const [modalEditar, setModalEditar] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const fetchTarefas = async () => {
    setCarregando(true);
    setErro("");
    try {
      const url = aba === "atrasadas" ? `${API_URL}/atrasadas` : API_URL;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Erro ao carregar tarefas");
      setTarefas(await res.json());
    } catch {
      setErro("Não foi possível conectar à API. Verifique se o servidor está rodando.");
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => { fetchTarefas(); }, [aba]);

  const criarTarefa = async (form) => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, dataLimite: new Date(form.dataLimite).toISOString() }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.mensagem || "Erro ao criar tarefa");
      }
      setModalCriar(false);
      fetchTarefas();
    } catch (e) {
      setErro(e.message);
    }
  };

  const editarTarefa = async (form) => {
    try {
      const res = await fetch(`${API_URL}/${modalEditar.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, dataLimite: new Date(form.dataLimite).toISOString() }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.mensagem || "Erro ao atualizar tarefa");
      }
      setModalEditar(null);
      fetchTarefas();
    } catch (e) {
      setErro(e.message);
    }
  };

  const removerTarefa = async (id) => {
    if (!confirm("Remover esta tarefa?")) return;
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      fetchTarefas();
    } catch {
      setErro("Erro ao remover tarefa");
    }
  };

  const toggleConcluida = async (tarefa) => {
    try {
      await fetch(`${API_URL}/${tarefa.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titulo: tarefa.titulo,
          descricao: tarefa.descricao,
          prioridade: tarefa.prioridade,
          dataLimite: tarefa.dataLimite,
          concluida: !tarefa.concluida,
        }),
      });
      fetchTarefas();
    } catch {
      setErro("Erro ao atualizar tarefa");
    }
  };

  const abas = [
    { id: "todas", label: "Todas" },
    { id: "atrasadas", label: "Atrasadas" },
  ];

  const tabStyle = (id) => ({
    padding: "6px 16px", fontSize: 14, borderRadius: "var(--border-radius-md)",
    cursor: "pointer", border: "0.5px solid",
    borderColor: aba === id ? "var(--color-border-primary)" : "var(--color-border-tertiary)",
    background: aba === id ? "var(--color-background-secondary)" : "transparent",
    color: aba === id ? "var(--color-text-primary)" : "var(--color-text-secondary)",
    fontWeight: aba === id ? 500 : 400,
  });

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "2rem 1rem" }}>
      <h2 style={{ sr: "only" }} className="sr-only">Gerenciador de tarefas</h2>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 500 }}>Tarefas</h1>
        <button onClick={() => setModalCriar(true)}>+ Nova tarefa</button>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: "1.25rem" }}>
        {abas.map(a => (
          <button key={a.id} style={tabStyle(a.id)} onClick={() => setAba(a.id)}>{a.label}</button>
        ))}
      </div>

      {erro && (
        <div style={{ background: "var(--color-background-danger)", color: "var(--color-text-danger)", borderRadius: "var(--border-radius-md)", padding: "10px 14px", fontSize: 13, marginBottom: "1rem" }}>
          {erro}
          <button onClick={() => setErro("")} style={{ marginLeft: 12, background: "none", border: "none", cursor: "pointer", color: "var(--color-text-danger)", fontWeight: 500 }}>×</button>
        </div>
      )}

      {carregando ? (
        <p style={{ color: "var(--color-text-secondary)", fontSize: 14 }}>Carregando...</p>
      ) : tarefas.length === 0 ? (
        <div style={{ textAlign: "center", padding: "3rem 0", color: "var(--color-text-secondary)" }}>
          <p style={{ fontSize: 15, margin: 0 }}>{aba === "atrasadas" ? "Nenhuma tarefa atrasada." : "Nenhuma tarefa encontrada."}</p>
          {aba === "todas" && <button onClick={() => setModalCriar(true)} style={{ marginTop: 12 }}>Criar primeira tarefa</button>}
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {tarefas.map(t => (
            <TarefaCard key={t.id} tarefa={t}
              onEditar={setModalEditar}
              onRemover={removerTarefa}
              onToggle={toggleConcluida}
            />
          ))}
        </div>
      )}

      {modalCriar && (
        <Modal title="Nova tarefa" onClose={() => setModalCriar(false)}>
          <TarefaForm onSalvar={criarTarefa} onCancelar={() => setModalCriar(false)} />
        </Modal>
      )}

      {modalEditar && (
        <Modal title="Editar tarefa" onClose={() => setModalEditar(null)}>
          <TarefaForm inicial={modalEditar} onSalvar={editarTarefa} onCancelar={() => setModalEditar(null)} />
        </Modal>
      )}
    </div>
  );
}
