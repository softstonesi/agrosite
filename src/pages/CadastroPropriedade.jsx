import React, { useState, useEffect } from 'react';
import '../assets/styles/CadastroProdutor.css';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

// Tela simples e comentada para cadastro de Propriedade Rural
export default function CadastroPropriedade({ povoados = [] }) {
  const [propriedade, setPropriedade] = useState({
    nome: '',
    proprietario: '',
    povoadoId: '',
    area: '',
    localizacao: '',
    atividades: '',
    status: 'Ativo',
    observacoes: '',
    dataCadastro: new Date().toISOString().slice(0, 10)
  });
  const [propriedades, setPropriedades] = useState([]);
  // Buscar propriedades da API ao carregar
  useEffect(() => {
    fetch(`${API_BASE_URL}/propriedades/`)
      .then(res => res.json())
      .then(data => setPropriedades(Array.isArray(data) ? data : (Array.isArray(data.propriedades) ? data.propriedades : [])))
      .catch(() => setMensagem('Erro ao buscar propriedades.'));
  }, []);
  const [editId, setEditId] = useState(null);
  const [propriedadeEdit, setPropriedadeEdit] = useState(null);
  const [mensagem, setMensagem] = useState('');

  const handleChange = e => {
    setPropriedade({ ...propriedade, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (editId) {
      setPropriedades(propriedades.map(p => p.id === editId ? { ...propriedade, id: editId } : p));
      setMensagem('Propriedade atualizada!');
      setEditId(null);
    } else {
      setPropriedades([...propriedades, { ...propriedade, id: Date.now() }]);
      setMensagem('Propriedade cadastrada com sucesso!');
    }
    setPropriedade({ nome: '', proprietario: '', povoadoId: '', area: '', localizacao: '', atividades: '', status: 'Ativo', observacoes: '', dataCadastro: new Date().toISOString().slice(0, 10) });
  };

  const handleEdit = (id) => {
    const p = propriedades.find(p => p.id === id);
    setPropriedadeEdit({ ...p });
    setEditId(id);
    setMensagem('');
  };

  const handleDelete = (id) => {
    setPropriedades(propriedades.filter(p => p.id !== id));
    setMensagem('Propriedade removida!');
    if (editId === id) {
      setEditId(null);
      setPropriedadeEdit(null);
    }
  };

  const handleEditChange = e => {
    setPropriedadeEdit({ ...propriedadeEdit, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = e => {
    e.preventDefault();
    setPropriedades(propriedades.map(p => p.id === editId ? { ...propriedadeEdit, id: editId } : p));
    setEditId(null);
    setPropriedadeEdit(null);
    setMensagem('Propriedade atualizada!');
  };

  return (
    <div className="cadastro-produtor-container">
      <h2>Cadastro de Propriedade Rural</h2>
      <div className="cadastro-form">
        <form onSubmit={handleSubmit} style={{marginBottom: 32}}>
          <fieldset>
            <legend>Dados da Propriedade</legend>
            <label htmlFor="nome">Nome da Propriedade</label>
            <input id="nome" name="nome" value={propriedade.nome} onChange={handleChange} required />

            <label htmlFor="proprietario">Proprietário</label>
            <input id="proprietario" name="proprietario" value={propriedade.proprietario} onChange={handleChange} required />

            <label htmlFor="povoadoId">Povoado</label>
            <select id="povoadoId" name="povoadoId" value={propriedade.povoadoId} onChange={handleChange} required>
              <option value="">Selecione</option>
              {povoados.map(p => (
                <option key={p.id} value={p.id}>{p.nome}</option>
              ))}
            </select>

            <label htmlFor="area">Área (ha)</label>
            <input id="area" name="area" type="number" value={propriedade.area} onChange={handleChange} />

            <label htmlFor="localizacao">Localização</label>
            <input id="localizacao" name="localizacao" value={propriedade.localizacao} onChange={handleChange} />

            <label htmlFor="atividades">Atividades</label>
            <input id="atividades" name="atividades" value={propriedade.atividades} onChange={handleChange} />

            <label htmlFor="status">Status</label>
            <select id="status" name="status" value={propriedade.status} onChange={handleChange}>
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
            </select>

            <label htmlFor="observacoes">Observações</label>
            <input id="observacoes" name="observacoes" value={propriedade.observacoes} onChange={handleChange} />

            <label htmlFor="dataCadastro">Data de Cadastro</label>
            <input 
              id="dataCadastro" 
              name="dataCadastro" 
              type="date"
              value={propriedade.dataCadastro} 
              readOnly 
              style={{ backgroundColor: '#f5f5f5', cursor: 'not-allowed' }}
            />
          </fieldset>
          <button type="submit" className="btn-cadastrar">{editId ? 'Salvar' : 'Cadastrar'}</button>
          {mensagem && <p className="mensagem-sucesso">{mensagem}</p>}
        </form>

        {/* Tabela de propriedades cadastradas */}
        <div style={{width: '100%', background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #0001', border: '1px solid #e0e0e0', padding: 24, marginBottom: 32}}>
          <h3>Propriedades Cadastradas</h3>
          <div style={{width: '100%', overflowX: 'auto'}}>
            <table style={{width: '100%', maxWidth: '100%', borderCollapse: 'collapse', tableLayout: 'auto'}}>
              <thead>
                <tr style={{ background: '#f7fafc' }}>
                  <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Nome</th>
                  <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Proprietário</th>
                  <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Área (ha)</th>
                  <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Atividades</th>
                  <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Status</th>
                  <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #e2e8f0' }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {propriedades.map(p => (
                  editId === p.id ? (
                    <tr key={p.id} style={{ background: '#f0f4f8' }}>
                      <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>
                        <input name="nome" value={propriedadeEdit.nome} onChange={handleEditChange} style={{width: '100%'}} />
                      </td>
                      <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>
                        <input name="proprietario" value={propriedadeEdit.proprietario} onChange={handleEditChange} style={{width: '100%'}} />
                      </td>
                      <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>
                        <input name="area" value={propriedadeEdit.area} onChange={handleEditChange} style={{width: '100%'}} />
                      </td>
                      <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>
                        <input name="atividades" value={propriedadeEdit.atividades} onChange={handleEditChange} style={{width: '100%'}} />
                      </td>
                      <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>
                        <select name="status" value={propriedadeEdit.status} onChange={handleEditChange} style={{width: '100%'}}>
                          <option value="Ativo">Ativo</option>
                          <option value="Inativo">Inativo</option>
                        </select>
                      </td>
                      <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0', textAlign: 'center' }}>
                        <button onClick={handleEditSubmit} className="btn-acao" style={{marginRight: 8}}>Salvar</button>
                        <button onClick={() => { setEditId(null); setPropriedadeEdit(null); }} className="btn-acao excluir">Cancelar</button>
                      </td>
                    </tr>
                  ) : (
                    <tr key={p.id} style={{ background: '#fff' }}>
                      <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>{p.nome}</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>{p.proprietario}</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>{p.area}</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>{p.atividades}</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>{p.status}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderBottom: '1px solid #e2e8f0' }}>
                        <button onClick={() => handleEdit(p.id)} className="btn-acao" style={{marginRight: 8}}>Editar</button>
                        <button onClick={() => handleDelete(p.id)} className="btn-acao excluir">Excluir</button>
                      </td>
                    </tr>
                  )
                ))}
                {propriedades.length === 0 && (
                  <tr><td colSpan={6} style={{textAlign: 'center', color: '#888'}}>Nenhuma propriedade cadastrada.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="info-section">
          <h3>Informações sobre Propriedades</h3>
          <div className="info-card">
            <h4>🏞️ Área da Propriedade</h4>
            <p>Informe a área em hectares (ha). Esta informação é importante para cálculos de produtividade e planejamento agrícola.</p>
          </div>
          <div className="info-card">
            <h4>🌾 Atividades Agrícolas</h4>
            <p>Descreva as principais atividades desenvolvidas na propriedade (culturas, criação de animais, etc.).</p>
          </div>
          <div className="info-card">
            <h4>📍 Localização</h4>
            <p>A propriedade deve estar vinculada a um povoado cadastrado. Use referências geográficas claras para facilitar a localização.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
