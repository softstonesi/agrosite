import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import Papa from 'papaparse';
import '../assets/styles/ImportarDados.css';

export default function ImportarDados() {
    const [file, setFile] = useState(null);
    const [data, setData] = useState([]);
    const [headers, setHeaders] = useState([]);
    const [targetTable, setTargetTable] = useState('familias'); // Tabela padrão
    const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

    const onDrop = useCallback(acceptedFiles => {
        const selectedFile = acceptedFiles[0];
        if (selectedFile && selectedFile.type === 'text/csv') {
            setFile(selectedFile);
            Papa.parse(selectedFile, {
                header: true,
                skipEmptyLines: true,
                complete: (results) => {
                    setHeaders(results.meta.fields);
                    setData(results.data);
                },
            });
        } else {
            alert('Por favor, envie um arquivo no formato CSV.');
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

    const handleImport = async () => {
        if (data.length === 0) {
            alert('Não há dados para importar.');
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/${targetTable}/import`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                alert('Dados importados com sucesso!');
                setFile(null);
                setData([]);
                setHeaders([]);
            } else {
                const errorData = await response.json();
                alert(`Erro ao importar: ${errorData.message || 'Erro desconhecido'}`);
            }
        } catch (error) {
            console.error('Erro na importação:', error);
            alert('Ocorreu um erro de rede. Tente novamente.');
        }
    };

    return (
        <div className="importar-dados-main">
            <div className="importar-header">
                <p>Importar Dados de CSV</p>
            </div>

            <div className="importar-container">
                <div {...getRootProps()} className={`upload-section ${isDragActive ? 'active' : ''}`}>
                    <input {...getInputProps()} accept=".csv" />
                    <div className="upload-icon">📤</div>
                    {file ? (
                        <p>Arquivo selecionado: {file.name}</p>
                    ) : (
                        <>
                            <p>Arraste e solte um arquivo CSV aqui, ou clique para selecionar</p>
                            <span>Apenas arquivos .csv são permitidos</span>
                        </>
                    )}
                </div>

                {data.length > 0 && (
                    <>
                        <div className="select-table-section">
                            <label htmlFor="table-select">Selecione a tabela de destino:</label>
                            <select 
                                id="table-select"
                                value={targetTable}
                                onChange={(e) => setTargetTable(e.target.value)}
                            >
                                <option value="familias">Famílias</option>
                                <option value="povoados">Povoados</option>
                                <option value="culturas">Culturas</option>
                                <option value="regioes">Regiões</option>
                                {/* Adicione outras tabelas conforme necessário */}
                            </select>
                        </div>

                        <div className="preview-section">
                            <h3 className="preview-header">Pré-visualização dos Dados ({data.length} linhas)</h3>
                            <div className="preview-table-container">
                                <table className="preview-table">
                                    <thead>
                                        <tr>
                                            {headers.map(header => <th key={header}>{header}</th>)}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.slice(0, 10).map((row, rowIndex) => (
                                            <tr key={rowIndex}>
                                                {headers.map(header => <td key={header}>{row[header]}</td>)}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="actions-section">
                            <button onClick={handleImport} className="btn-importar" disabled={data.length === 0}>
                                Importar Dados
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
