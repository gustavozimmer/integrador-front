import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './Dashboard.css';

export default function Dashboard() {
  const { user, isAdmin, logout } = useAuth();
  const [sensores, setSensores] = useState([]);
  const [leituras, setLeituras] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('sensores');
  const [selectedSensor, setSelectedSensor] = useState(null);
  const [resumo, setResumo] = useState(null);
  const [resumoLoading, setResumoLoading] = useState(false);

  useEffect(() => {
    carregarSensores();
  }, []);

  const carregarSensores = async () => {
    try {
      setLoading(true);
      const data = await api.listSensores({ ordering: 'id' });
      setSensores(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const carregarLeituras = async (sensorId = null) => {
    try {
      setLoading(true);
      const params = { ordering: '-data_hora' };
      if (sensorId) params.sensor = sensorId;
      const data = await api.listLeituras(params);
      setLeituras(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const carregarResumo = async (sensorId) => {
    try {
      setResumoLoading(true);
      const data = await api.getSensorResumo(sensorId);
      setResumo(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setResumoLoading(false);
    }
  };

  const handleSensorClick = (sensor) => {
    setSelectedSensor(sensor);
    carregarLeituras(sensor.id);
    carregarResumo(sensor.id);
  };

  const formatDate = (iso) => {
    if (!iso) return '-';
    return new Date(iso).toLocaleString('pt-BR');
  };

  const formatValor = (valor, unidade) => {
    if (valor === null || valor === undefined) return '-';
    const unidades = { C: '°C', '%': '%', LUX: ' lux', UN: '' };
    return `${Number(valor).toFixed(2)} ${unidades[unidade] || unidade}`;
  };

  const getTipoIcon = (tipo) => {
    const icons = { TEMP: '🌡️', UMID: '💧', LUMI: '☀️', PASS: '🚶' };
    return icons[tipo] || '📊';
  };

  if (loading && sensores.length === 0) {
    return <div className="dashboard-loading">Carregando...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>🏙️ Dashboard</h1>
          <span className="user-badge">{user?.username} ({user?.tipo_usuario})</span>
        </div>
        <button className="btn btn-secondary" onClick={logout}>Sair</button>
      </header>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="dashboard-tabs">
        <button
          className={`tab ${activeTab === 'sensores' ? 'active' : ''}`}
          onClick={() => setActiveTab('sensores')}
        >
          📡 Sensores ({sensores.length})
        </button>
        <button
          className={`tab ${activeTab === 'leituras' ? 'active' : ''}`}
          onClick={() => setActiveTab('leituras')}
        >
          📈 Leituras
        </button>
        {isAdmin && (
          <button
            className={`tab ${activeTab === 'auditoria' ? 'active' : ''}`}
            onClick={() => setActiveTab('auditoria')}
          >
            📋 Auditoria
          </button>
        )}
      </div>

      {activeTab === 'sensores' && (
        <div className="tab-content">
          <div className="sensores-grid">
            {sensores.map((sensor) => (
              <div
                key={sensor.id}
                className={`sensor-card ${selectedSensor?.id === sensor.id ? 'selected' : ''}`}
                onClick={() => handleSensorClick(sensor)}
              >
                <div className="sensor-header">
                  <span className="sensor-icon">{getTipoIcon(sensor.tipo)}</span>
                  <span className="sensor-tipo">{sensor.tipo_display}</span>
                </div>
                <div className="sensor-info">
                  <div className="sensor-modelo">{sensor.modelo_nome}</div>
                  <div className="sensor-mac">{sensor.microcontrolador_mac}</div>
                </div>
                <div className="sensor-status">
                  <span className={`status ${sensor.is_active ? 'active' : 'inactive'}`}>
                    {sensor.is_active ? 'Ativo' : 'Inativo'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {selectedSensor && (
            <div className="sensor-detail">
              <h3>Detalhes do Sensor: {selectedSensor.tipo_display} #{selectedSensor.id}</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <label>Modelo</label>
                  <span>{selectedSensor.modelo_nome}</span>
                </div>
                <div className="detail-item">
                  <label>Microcontrolador</label>
                  <span>{selectedSensor.microcontrolador_mac}</span>
                </div>
                <div className="detail-item">
                  <label>Tipo</label>
                  <span>{selectedSensor.tipo_display}</span>
                </div>
                <div className="detail-item">
                  <label>Unidade</label>
                  <span>{selectedSensor.unidade_medida_display}</span>
                </div>
                <div className="detail-item">
                  <label>Status</label>
                  <span className={`status ${selectedSensor.is_active ? 'active' : 'inactive'}`}>
                    {selectedSensor.is_active ? 'Ativo' : 'Inativo'}
                  </span>
                </div>
                <div className="detail-item">
                  <label>Cadastrado em</label>
                  <span>{formatDate(selectedSensor.data_cadastro)}</span>
                </div>
              </div>

              {resumo && (
                <div className="resumo-section">
                  <h4>📊 Resumo Estatístico</h4>
                  <div className="resumo-grid">
                    <div className="stat-card">
                      <div className="stat-value">{resumo.quantidade_leituras}</div>
                      <div className="stat-label">Total de Leituras</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-value">
                        {resumo.valor_minimo !== null ? formatValor(resumo.valor_minimo, selectedSensor.unidade_medida) : '-'}
                      </div>
                      <div className="stat-label">Mínimo</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-value">
                        {resumo.valor_maximo !== null ? formatValor(resumo.valor_maximo, selectedSensor.unidade_medida) : '-'}
                      </div>
                      <div className="stat-label">Máximo</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-value">
                        {resumo.valor_medio !== null ? formatValor(resumo.valor_medio, selectedSensor.unidade_medida) : '-'}
                      </div>
                      <div className="stat-label">Média</div>
                    </div>
                  </div>
                  <div className="resumo-periodo">
                    Período: {resumo.data_inicio ? formatDate(resumo.data_inicio) : 'Início'} até {resumo.data_fim ? formatDate(resumo.data_fim) : 'Agora'}
                  </div>
                </div>
              )}

              <div className="leituras-section">
                <h4>📈 Leituras Recentes</h4>
                {leituras.length === 0 ? (
                  <p className="empty-state">Nenhuma leitura encontrada</p>
                ) : (
                  <table className="leituras-table">
                    <thead>
                      <tr>
                        <th>Valor</th>
                        <th>Data/Hora</th>
                        <th>Registrado em</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leituras.slice(0, 20).map((leitura) => (
                        <tr key={leitura.id}>
                          <td><strong>{formatValor(leitura.valor, leitura.sensor_unidade)}</strong></td>
                          <td>{formatDate(leitura.data_hora)}</td>
                          <td>{formatDate(leitura.criado_em)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'leituras' && (
        <div className="tab-content">
          <h2>Todas as Leituras</h2>
          {leituras.length === 0 && sensores.length > 0 ? (
            <p className="empty-state">Selecione um sensor na aba "Sensores" para ver as leituras</p>
          ) : leituras.length === 0 ? (
            <p className="empty-state">Nenhuma leitura encontrada</p>
          ) : (
            <table className="leituras-table">
              <thead>
                <tr>
                  <th>Sensor</th>
                  <th>Tipo</th>
                  <th>Valor</th>
                  <th>Data/Hora</th>
                  <th>Registrado em</th>
                </tr>
              </thead>
              <tbody>
                {leituras.slice(0, 50).map((leitura) => (
                  <tr key={leitura.id}>
                    <td>{leitura.modelo_sensor_nome} (#{leitura.sensor})</td>
                    <td>{leitura.sensor_tipo}</td>
                    <td><strong>{formatValor(leitura.valor, leitura.sensor_unidade)}</strong></td>
                    <td>{formatDate(leitura.data_hora)}</td>
                    <td>{formatDate(leitura.criado_em)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {activeTab === 'auditoria' && (
        <div className="tab-content">
          <h2>📋 Log de Auditoria</h2>
          <AuditLogList />
        </div>
      )}
    </div>
  );
}

function AuditLogList() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    carregarLogs();
  }, [page]);

  const carregarLogs = async () => {
    try {
      setLoading(true);
      const data = await api.listAuditoria({ page, page_size: 20, ordering: '-timestamp' });
      setLogs(data.results || data);
      setTotalPages(Math.ceil((data.count || data.length) / 20));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatAction = (action) => {
    const labels = {
      CREATE: '➕ Criação',
      UPDATE: '✏️ Atualização',
      DELETE: '🗑️ Exclusão',
      ACTIVATE: '✅ Ativação',
      DEACTIVATE: '⏸️ Desativação',
    };
    return labels[action] || action;
  };

  if (loading && logs.length === 0) return <div className="dashboard-loading">Carregando...</div>;

  return (
    <div>
      {logs.length === 0 ? (
        <p className="empty-state">Nenhum registro de auditoria</p>
      ) : (
        <>
          <table className="leituras-table">
            <thead>
              <tr>
                <th>Ação</th>
                <th>Modelo</th>
                <th>Objeto</th>
                <th>Usuário</th>
                <th>Data/Hora</th>
                <th>IP</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <td>{formatAction(log.action)}</td>
                  <td>{log.model_name}</td>
                  <td>{log.object_repr || `#${log.object_id}`}</td>
                  <td>{log.username || log.user || 'Sistema'}</td>
                  <td>{new Date(log.timestamp).toLocaleString('pt-BR')}</td>
                  <td>{log.ip_address || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="pagination">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Anterior</button>
            <span>Página {page} de {totalPages}</span>
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page >= totalPages}>Próxima</button>
          </div>
        </>
      )}
    </div>
  );
}