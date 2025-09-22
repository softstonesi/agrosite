import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import GraficoMedicoes from '../components/GraficoMedicoes';
import '../assets/styles/Dashboard.css';

const MedicoesDetalhadas = () => {
  const { fazendaId } = useParams();
  const navigate = useNavigate();
  const [fazenda, setFazenda] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/Agro.json')
      .then(response => response.json())
      .then(data => {
        const fazendaEncontrada = data.fazendas?.find(f => f.id === parseInt(fazendaId));
        if (fazendaEncontrada) {
          // Enriquecer dados da fazenda
          const povoado = data.povoados?.find(p => p.id === fazendaEncontrada.povoado_id);
          const cidade = data.cidades?.find(c => c.id === povoado?.cidade_id);
          const produtor = data.produtores?.find(p => p.id === fazendaEncontrada.produtor_id);
          const atividade = data.atividades?.find(a => a.id === fazendaEncontrada.atividade_id);
          
          setFazenda({
            ...fazendaEncontrada,
            povoado: povoado?.nome || 'N/A',
            cidade: cidade?.nome || 'N/A',
            produtor: produtor || {},
            atividade: atividade?.nome || 'N/A'
          });
        }
        setLoading(false);
      })
      .catch(error => {
        console.error('Erro ao buscar dados:', error);
        setLoading(false);
      });
  }, [fazendaId]);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '60vh',
        flexDirection: 'column'
      }}>
        <div style={{
          width: '60px',
          height: '60px',
          border: '6px solid #f3f3f3',
          borderTop: '6px solid var(--primary-color, #4CAF50)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          marginBottom: '1rem'
        }}></div>
        <p style={{ color: 'var(--text-color, #666)', fontSize: '1.1rem' }}>
          Carregando dados das medições...
        </p>
      </div>
    );
  }

  if (!fazenda) {
    return (
      <div className="dashboard-main">
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <h2 style={{ color: '#666', marginBottom: '1rem' }}>Fazenda não encontrada</h2>
          <button 
            onClick={() => navigate('/Relatorios')}
            style={{
              background: '#4CAF50',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            Voltar aos Relatórios
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-main">
      <div className="dashboard-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, color: '#2d3748' }}>Medições Detalhadas</h1>
          <button 
            onClick={() => navigate('/Relatorios')}
            style={{
              background: '#6c757d',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '6px',
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            ← Voltar
          </button>
        </div>
      </div>

      {/* Informações da Fazenda */}
      <div style={{
        background: '#ffffff',
        borderRadius: '16px',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e2e8f0'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          <div>
            <h3 style={{ color: '#2d3748', marginBottom: '1rem', fontSize: '1.5rem' }}>
              🏡 {fazenda.nome}
            </h3>
            <div style={{ color: '#4a5568', fontSize: '1rem', lineHeight: '1.6' }}>
              <p><strong>Localização:</strong> {fazenda.povoado}, {fazenda.cidade}</p>
              <p><strong>Produtor:</strong> {fazenda.produtor.nome}</p>
              <p><strong>Atividade:</strong> {fazenda.atividade}</p>
            </div>
          </div>
          
          <div>
            <h4 style={{ color: '#2d3748', marginBottom: '1rem' }}>Dados Atuais</h4>
            <div style={{ color: '#4a5568', fontSize: '0.95rem', lineHeight: '1.6' }}>
              <p><strong>Área:</strong> {fazenda.area} hectares</p>
              <p><strong>Produção:</strong> {fazenda.producao?.toLocaleString('pt-BR')} kg</p>
              <p><strong>Produtividade:</strong> {fazenda.produtividade} ton/ha</p>
              <p><strong>Status:</strong> 
                <span style={{
                  marginLeft: '0.5rem',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontSize: '0.8rem',
                  fontWeight: '500',
                  background: fazenda.status === 'Colhido' ? '#d4edda' : 
                            fazenda.status === 'Em Andamento' ? '#fff3cd' : '#f8d7da',
                  color: fazenda.status === 'Colhido' ? '#155724' : 
                         fazenda.status === 'Em Andamento' ? '#856404' : '#721c24'
                }}>
                  {fazenda.status}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Gráfico de Medições */}
      {fazenda.medicoes && fazenda.medicoes.length > 0 ? (
        <GraficoMedicoes fazenda={fazenda} />
      ) : (
        <div style={{
          background: '#ffffff',
          borderRadius: '16px',
          padding: '3rem',
          textAlign: 'center',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ color: '#666', marginBottom: '1rem' }}>Nenhuma Medição Registrada</h3>
          <p style={{ color: '#888', fontSize: '1.1rem' }}>
            Esta fazenda ainda não possui medições periódicas registradas.
          </p>
          <p style={{ color: '#888', fontSize: '0.95rem', marginTop: '1rem' }}>
            As medições permitem acompanhar a evolução da produção ao longo do tempo.
          </p>
        </div>
      )}

      {/* Tabela Detalhada de Medições */}
      {fazenda.medicoes && fazenda.medicoes.length > 0 && (
        <div style={{
          background: '#ffffff',
          borderRadius: '16px',
          padding: '1.5rem',
          marginTop: '2rem',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ color: '#2d3748', marginBottom: '1.5rem' }}>Detalhes das Medições</h3>
          <div style={{ width: '100%', overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              maxWidth: '100%',
              borderCollapse: 'collapse',
              tableLayout: 'auto',
              fontSize: '0.9rem'
            }}>
              <thead>
                <tr style={{ background: '#f7fafc' }}>
                  <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Data</th>
                  <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Tipo</th>
                  <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #e2e8f0' }}>Produção Est. (kg)</th>
                  <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #e2e8f0' }}>Produtividade (ton/ha)</th>
                  <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #e2e8f0' }}>Custo Acum. (R$)</th>
                  <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Observações</th>
                </tr>
              </thead>
              <tbody>
                {fazenda.medicoes.map((medicao, index) => (
                  <tr key={medicao.id} style={{ 
                    background: index % 2 === 0 ? '#ffffff' : '#f8fafc',
                    transition: 'background-color 0.2s ease'
                  }}>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>
                      {new Date(medicao.data).toLocaleDateString('pt-BR')}
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '12px',
                        fontSize: '0.8rem',
                        fontWeight: '500',
                        background: medicao.tipo === 'Plantio' ? '#e3f2fd' : 
                                  medicao.tipo === 'Colheita' ? '#e8f5e8' : 
                                  medicao.tipo === 'Mensal' ? '#fff3e0' :
                                  medicao.tipo === 'Trimestral' ? '#f3e5f5' : '#f5f5f5',
                        color: medicao.tipo === 'Plantio' ? '#1976d2' : 
                               medicao.tipo === 'Colheita' ? '#388e3c' : 
                               medicao.tipo === 'Mensal' ? '#f57600' :
                               medicao.tipo === 'Trimestral' ? '#7b1fa2' : '#666'
                      }}>
                        {medicao.tipo}
                      </span>
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right', borderBottom: '1px solid #e2e8f0' }}>
                      {medicao.producaoEstimada?.toLocaleString('pt-BR') || '0'}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right', borderBottom: '1px solid #e2e8f0' }}>
                      {medicao.produtividadeEstimada}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right', borderBottom: '1px solid #e2e8f0' }}>
                      R$ {medicao.custoAcumulado?.toLocaleString('pt-BR')}
                    </td>
                    <td style={{ 
                      padding: '12px', 
                      borderBottom: '1px solid #e2e8f0',
                      maxWidth: '200px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }} title={medicao.observacoes}>
                      {medicao.observacoes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicoesDetalhadas;
