import React, { useState } from 'react';

// Tela simples e comentada para cadastro de Município
export default function CadastroMunicipio() {
  const [municipio, setMunicipio] = useState({
    nome: '',
    uf: '',
    codigoIbge: '',
    status: 'Ativo'
  });
  const [municipios, setMunicipios] = useState([]);
  const [editId, setEditId] = useState(null);
  const [municipioEdit, setMunicipioEdit] = useState(null);
  const [mensagem, setMensagem] = useState('');

  const handleChange = e => {
    setMunicipio({ ...municipio, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (editId) {
      setMunicipios(municipios.map(m => m.id === editId ? { ...municipio, id: editId } : m));
      setMensagem('Município atualizado!');
      setEditId(null);
    } else {
      setMunicipios([...municipios, { ...municipio, id: Date.now() }]);
      setMensagem('Município cadastrado com sucesso!');
    }
    setMunicipio({ nome: '', uf: '', codigoIbge: '', status: 'Ativo' });
  };

  const handleEdit = (id) => {
    const m = municipios.find(m => m.id === id);
    setMunicipioEdit({ ...m });
    setEditId(id);
    setMensagem('');
  };

  const handleDelete = (id) => {
    setMunicipios(municipios.filter(m => m.id !== id));
    setMensagem('Município removido!');
    if (editId === id) {
      setEditId(null);
      setMunicipioEdit(null);
    }
  };

  const handleEditChange = e => {
    setMunicipioEdit({ ...municipioEdit, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = e => {
    e.preventDefault();
    setMunicipios(municipios.map(m => m.id === editId ? { ...municipioEdit, id: editId } : m));
    setEditId(null);
    setMunicipioEdit(null);
    setMensagem('Município atualizado!');
  };

  return (
    <div className="cadastro-produtor-container">
      <h2>Cadastro de Município</h2>
      <form className="cadastro-form" onSubmit={handleSubmit} style={{marginBottom: 32}}>
        <label>Nome
          <input name="nome" value={municipio.nome} onChange={handleChange} required />
        </label>
        <label>UF
          <input name="uf" value={municipio.uf} onChange={handleChange} required maxLength={2} />
        </label>
        <label>Código IBGE
          <input name="codigoIbge" value={municipio.codigoIbge} onChange={handleChange} />
        </label>
        <label>Status
          <select name="status" value={municipio.status} onChange={handleChange}>
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
          </select>
        </label>
        <button type="submit" className="btn-cadastrar">{editId ? 'Salvar' : 'Cadastrar'}</button>
        {mensagem && <p className="mensagem-sucesso">{mensagem}</p>}
      </form>

      {/* Tabela de municípios cadastrados */}
      <div style={{width: '100%', background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #0001', border: '1px solid #e0e0e0', padding: 24, marginBottom: 32}}>
        <h3>Municípios Cadastrados</h3>
        <div style={{width: '100%', overflowX: 'auto'}}>
          <table style={{width: '100%', maxWidth: '100%', borderCollapse: 'collapse', tableLayout: 'auto'}}>
            <thead>
              <tr style={{ background: '#f7fafc' }}>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Nome</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>UF</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Código IBGE</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Status</th>
                <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #e2e8f0' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {municipios.map(m => (
                editId === m.id ? (
                  <tr key={m.id} style={{ background: '#f0f4f8' }}>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>
                      <input name="nome" value={municipioEdit.nome} onChange={handleEditChange} style={{width: '100%'}} />
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>
                      <input name="uf" value={municipioEdit.uf} onChange={handleEditChange} style={{width: '100%'}} />
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>
                      <input name="codigoIbge" value={municipioEdit.codigoIbge} onChange={handleEditChange} style={{width: '100%'}} />
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>
                      <select name="status" value={municipioEdit.status} onChange={handleEditChange} style={{width: '100%'}}>
                        <option value="Ativo">Ativo</option>
                        <option value="Inativo">Inativo</option>
                      </select>
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0', textAlign: 'center' }}>
                      <button onClick={handleEditSubmit} className="btn-acao" style={{marginRight: 8}}>Salvar</button>
                      <button onClick={() => { setEditId(null); setMunicipioEdit(null); }} className="btn-acao excluir">Cancelar</button>
                    </td>
                  </tr>
                ) : (
                  <tr key={m.id} style={{ background: '#fff' }}>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>{m.nome}</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>{m.uf}</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>{m.codigoIbge}</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>{m.status}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderBottom: '1px solid #e2e8f0' }}>
                      <button onClick={() => handleEdit(m.id)} className="btn-acao" style={{marginRight: 8}}>Editar</button>
                      <button onClick={() => handleDelete(m.id)} className="btn-acao excluir">Excluir</button>
                    </td>
                  </tr>
                )
              ))}
              {municipios.length === 0 && (
                <tr><td colSpan={5} style={{textAlign: 'center', color: '#888'}}>Nenhum município cadastrado.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
