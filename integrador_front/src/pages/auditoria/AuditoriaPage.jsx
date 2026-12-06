import { useState, useEffect, useMemo } from 'react';
import DataTable from '../../components/ui/DataTable';
import PageHeader from '../../components/ui/PageHeader';
import Select from '../../components/ui/Select';
import Input from '../../components/ui/Input';
import api from '../../services/api';
import './AuditoriaPage.css';

export default function AuditoriaPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [filters, setFilters] = useState({
    user_id: '',
    action: '',
    model_name: '',
    object_id: '',
    date_from: '',
    date_to: '',
    ordering: '-timestamp',
  });

  const actions = [
    { value: '', label: 'Todas' },
    { value: 'CREATE', label: 'Criação' },
    { value: 'UPDATE', label: 'Atualização' },
    { value: 'DELETE', label: 'Exclusão' },
    { value: 'ACTIVATE', label: 'Ativação' },
    { value: 'DEACTIVATE', label: 'Desativação' },
  ];

  const fetchLogs = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {
        page: currentPage,
        page_size: pageSize,
        ordering: filters.ordering,
      };
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== '' && value !== null && value !== undefined && key !== 'ordering') {
          params[key] = value;
        }
      });
      const response = await api.listAuditoria(params);
      setLogs(response.results || response);
      setTotalCount(response.count || (response.results ? response.count : response.length));
    } catch (err) {
      setError(err.message || 'Erro ao carregar logs de auditoria');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [currentPage, pageSize, filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handlePageSizeChange = (size) => {
    setPageSize(Number(size));
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    const totalPages = Math.ceil(totalCount / pageSize);
    setCurrentPage(Math.max(1, Math.min(totalPages, page)));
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

  const columns = useMemo(() => [
    { key: 'action', label: 'Ação', sortable: true, width: '140px', render: v => formatAction(v) },
    { key: 'model_name', label: 'Modelo', sortable: true, width: '130px' },
    { key: 'object_repr', label: 'Objeto', sortable: false, render: (v, row) => row.object_repr || `#${row.object_id}` },
    { key: 'username', label: 'Usuário', sortable: true, width: '130px', render: v => v || 'Sistema' },
    { key: 'timestamp', label: 'Data/Hora', sortable: true, width: '180px', render: v => v ? new Date(v).toLocaleString('pt-BR') : '-' },
    { key: 'ip_address', label: 'IP', sortable: true, width: '130px', render: v => v || '-' },
    { key: 'request_method', label: 'Método', sortable: true, width: '90px', align: 'center' },
    { key: 'request_path', label: 'Caminho', sortable: true, render: v => v || '-' },
  ], []);

  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <div className="auditoria-page">
      <PageHeader
        title="Auditoria"
        subtitle="Histórico das operações realizadas na API (somente leitura)"
        breadcrumb={[
          { label: 'Dashboard', path: '/dashboard' },
          { label: 'Auditoria' },
        ]}
      />

      {error && <div className="alert alert-error">{error}</div>}

      <div className="filters-panel">
        <div className="filters-grid">
          <Select
            label="Ação"
            id="action"
            value={filters.action}
            onChange={e => handleFilterChange('action', e.target.value)}
            options={actions}
            placeholder="Todas as ações"
          />
          <Input
            label="ID do Usuário"
            id="user_id"
            type="number"
            value={filters.user_id}
            onChange={e => handleFilterChange('user_id', e.target.value)}
            placeholder="Ex: 1"
          />
          <Input
            label="Modelo"
            id="model_name"
            type="text"
            value={filters.model_name}
            onChange={e => handleFilterChange('model_name', e.target.value)}
            placeholder="Ex: api.Sensor"
          />
          <Input
            label="ID do Objeto"
            id="object_id"
            type="text"
            value={filters.object_id}
            onChange={e => handleFilterChange('object_id', e.target.value)}
            placeholder="Ex: 1"
          />
          <Input
            label="Data inicial"
            id="date_from"
            type="date"
            value={filters.date_from}
            onChange={e => handleFilterChange('date_from', e.target.value)}
          />
          <Input
            label="Data final"
            id="date_to"
            type="date"
            value={filters.date_to}
            onChange={e => handleFilterChange('date_to', e.target.value)}
          />
          <Select
            label="Ordenar por"
            id="ordering"
            value={filters.ordering}
            onChange={e => handleFilterChange('ordering', e.target.value)}
            options={[
              { value: '-timestamp', label: 'Mais recentes primeiro' },
              { value: 'timestamp', label: 'Mais antigas primeiro' },
              { value: 'action', label: 'Ação (A-Z)' },
              { value: '-action', label: 'Ação (Z-A)' },
              { value: 'model_name', label: 'Modelo (A-Z)' },
              { value: 'user_id', label: 'Usuário' },
            ]}
          />
        </div>
      </div>

      <DataTable
        columns={columns}
        data={logs}
        keyField="id"
        loading={loading}
        emptyMessage="Nenhum registro de auditoria encontrado"
        sortable
        defaultSort={{ key: 'timestamp', direction: 'desc' }}
        pagination={false}
      />

      {totalCount > 0 && (
        <div className="auditoria-pagination">
          <div className="pagination-info">
            Mostrando {(currentPage - 1) * pageSize + 1} a {Math.min(currentPage * pageSize, totalCount)} de {totalCount} registros
          </div>
          <div className="pagination-controls">
            <select
              value={pageSize}
              onChange={e => handlePageSizeChange(e.target.value)}
              className="page-size-select"
              aria-label="Itens por página"
            >
              {[10, 20, 50, 100].map(size => (
                <option key={size} value={size}>{size} por página</option>
              ))}
            </select>
            <button
              className="btn btn-sm btn-outline"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Página anterior"
            >
              ← Anterior
            </button>
            <span className="page-indicator">
              Página {currentPage} de {totalPages}
            </span>
            <button
              className="btn btn-sm btn-outline"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              aria-label="Próxima página"
            >
              Próxima →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}