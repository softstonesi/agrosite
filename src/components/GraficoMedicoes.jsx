import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const GraficoMedicoes = ({ fazenda }) => {
  if (!fazenda || !fazenda.medicoes || fazenda.medicoes.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
        <p>Nenhuma medição disponível para esta fazenda</p>
      </div>
    );
  }

  // Prepara os dados para o gráfico
  const labels = fazenda.medicoes.map(medicao => {
    const data = new Date(medicao.data);
    return data.toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' });
  });

  const data = {
    labels,
    datasets: [
      {
        label: 'Produção Estimada (ton)',
        data: fazenda.medicoes.map(m => m.producaoEstimada),
        borderColor: '#4CAF50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Produtividade (ton/ha)',
        data: fazenda.medicoes.map(m => m.produtividadeEstimada),
        borderColor: '#2196F3',
        backgroundColor: 'rgba(33, 150, 243, 0.1)',
        tension: 0.4,
        yAxisID: 'y1',
      },
      {
        label: 'Custo Acumulado (R$ mil)',
        data: fazenda.medicoes.map(m => m.custoAcumulado / 1000),
        borderColor: '#FF9800',
        backgroundColor: 'rgba(255, 152, 0, 0.1)',
        tension: 0.4,
        yAxisID: 'y2',
      }
    ],
  };

  const options = {
    responsive: true,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      title: {
        display: true,
        text: `Evolução das Medições - ${fazenda.nome}`,
        font: {
          size: 16,
          weight: 'bold'
        }
      },
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          afterBody: function(tooltipItems) {
            const index = tooltipItems[0].dataIndex;
            const medicao = fazenda.medicoes[index];
            return [
              `Tipo: ${medicao.tipo}`,
              `Data: ${new Date(medicao.data).toLocaleDateString('pt-BR')}`,
              `Obs: ${medicao.observacoes}`
            ];
          }
        }
      }
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Período das Medições'
        }
      },
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        title: {
          display: true,
          text: 'Produção (ton) / Produtividade (ton/ha)'
        },
      },
      y1: {
        type: 'linear',
        display: false,
        position: 'left',
        grid: {
          drawOnChartArea: false,
        },
      },
      y2: {
        type: 'linear',
        display: true,
        position: 'right',
        title: {
          display: true,
          text: 'Custo (R$ mil)'
        },
        grid: {
          drawOnChartArea: false,
        },
      },
    },
  };

  return (
    <div style={{ 
      backgroundColor: '#fff', 
      borderRadius: '12px', 
      padding: '1.5rem',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      margin: '1rem 0'
    }}>
      <Line data={data} options={options} />
      
      {/* Lista de medições */}
      <div style={{ marginTop: '1.5rem' }}>
        <h4 style={{ color: '#333', marginBottom: '1rem' }}>Histórico de Medições</h4>
        <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
          {fazenda.medicoes.map((medicao, index) => (
            <div key={medicao.id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.5rem',
              borderBottom: '1px solid #f0f0f0',
              fontSize: '0.9rem'
            }}>
              <div>
                <strong>{new Date(medicao.data).toLocaleDateString('pt-BR')}</strong>
                <span style={{ marginLeft: '0.5rem', color: '#666' }}>({medicao.tipo})</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div>Prod: {medicao.producaoEstimada} ton</div>
                <div style={{ color: '#666', fontSize: '0.8rem' }}>
                  {medicao.produtividadeEstimada} ton/ha
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GraficoMedicoes;
