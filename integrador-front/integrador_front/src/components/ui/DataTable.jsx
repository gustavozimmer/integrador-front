import { useState, useMemo } from 'react';
import './DataTable.css';

export default function DataTable({
  columns,
  data,
  keyField = 'id',
  loading = false,
  emptyMessage = 'Nenhum registro encontrado',
  onRowClick,
  sortable = true,
  defaultSort = null,
  pagination = true,
  pageSize = 10,
  showPageSizeSelector = true,
  className = '',
}) {
  const [sortConfig, setSortConfig] = useState(defaultSort || { key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [localPageSize, setLocalPageSize] = useState(pageSize);

  const sortedData = useMemo(() => {
    if (!sortable || !sortConfig.key) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (aVal === bVal) return 0;
      const direction = sortConfig.direction === 'asc' ? 1 : -1;
      return aVal > bVal ? direction : -direction;
    });
  }, [data, sortConfig, sortable]);

  const paginatedData = useMemo(() => {
    if (!pagination) return sortedData;
    const start = (currentPage - 1) * localPageSize;
    return sortedData.slice(start, start + localPageSize);
  }, [sortedData, pagination, currentPage, localPageSize]);

  const totalPages = Math.ceil(sortedData.length / localPageSize);

  const handleSort = (key) => {
    if (!sortable) return;
    setSortConfig(current => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc',
    }));
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(Math.max(1, Math.min(totalPages, page)));
  };

  const handlePageSizeChange = (size) => {
    setLocalPageSize(Number(size));
    setCurrentPage(1);
  };

  if (loading) {
    return (
      <div className="datatable-container">
        <div className="datatable-loading">
          <div className="spinner"></div>
          <p>Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`datatable-container ${className}`}>
      <div className="datatable-wrapper">
        <table className="datatable">
          <thead>
            <tr>
              {columns.map(col => (
                <th
                  key={col.key}
                  className={col.sortable !== false && sortable ? 'sortable' : ''}
                  onClick={() => col.sortable !== false && handleSort(col.key)}
                  style={{ width: col.width, textAlign: col.align }}
                >
                  <div className="th-content">
                    <span>{col.label}</span>
                    {col.sortable !== false && sortable && sortConfig.key === col.key && (
                      <span className="sort-icon">
                        {sortConfig.direction === 'asc' ? '▲' : '▼'}
                      </span>
                    )}
                  </div>
                </th>
              ))}
              {onRowClick && <th style={{ width: '48px' }} />}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (onRowClick ? 1 : 0)} className="empty-row">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginatedData.map(row => (
                <tr
                  key={row[keyField]}
                  onClick={() => onRowClick?.(row)}
                  className={onRowClick ? 'clickable' : ''}
                >
                  {columns.map(col => (
                    <td key={col.key} style={{ textAlign: col.align }}>
                      {col.render ? col.render(row[col.key], row) : row[col.key] ?? '-'}
                    </td>
                  ))}
                  {onRowClick && (
                    <td className="actions-cell">
                      <button className="btn-icon btn-ghost" onClick={e => { e.stopPropagation(); onRowClick(row); }} aria-label="Ver detalhes">
                        👁
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {pagination && sortedData.length > 0 && (
        <div className="datatable-pagination">
          <div className="pagination-info">
            Mostrando {(currentPage - 1) * localPageSize + 1} a {Math.min(currentPage * localPageSize, sortedData.length)} de {sortedData.length} registros
          </div>
          <div className="pagination-controls">
            {showPageSizeSelector && (
              <select
                value={localPageSize}
                onChange={e => handlePageSizeChange(e.target.value)}
                className="page-size-select"
                aria-label="Itens por página"
              >
                {[10, 25, 50, 100].map(size => (
                  <option key={size} value={size}>{size} por página</option>
                ))}
              </select>
            )}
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