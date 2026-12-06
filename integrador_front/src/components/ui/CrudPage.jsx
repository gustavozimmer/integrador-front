import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import DataTable from './DataTable';
import Modal from './Modal';
import Button from './Button';
import PageHeader from './PageHeader';
import Input from './Input';
import Select from './Select';
import { useAuth } from '../../context/AuthContext';
import './CrudPage.css';

export function createCrudPage({
  entityName,
  entityNamePlural,
  api,
  columns,
  formFields,
  getInitialFormData = () => ({}),
  transformSubmitData = data => data,
  transformRowData = row => row,
  permissions,
  defaultSort = { key: 'id', direction: 'asc' },
  pageSize = 10,
  filters = [],
  extraActions = [],
  CustomModal = null, // Optional custom modal component
}) {
  return function CrudPage() {
    const { id } = useParams();
    const { isAdmin } = useAuth();
    const isEditing = Boolean(id);

    // Default permissions: ADMIN = full CRUD, USER = view only
    const effectivePermissions = permissions || {
      create: isAdmin,
      edit: isAdmin,
      delete: isAdmin,
      view: true,
    };

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('create'); // 'create' | 'edit' | 'view'
    const [selectedItem, setSelectedItem] = useState(null);
    const [formData, setFormData] = useState(getInitialFormData());
    const [formErrors, setFormErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [filterValues, setFilterValues] = useState({});

    const fetchData = useCallback(async (page = 1) => {
      setLoading(true);
      setError('');
      try {
        const params = { page, page_size: pageSize, ordering: `${defaultSort.direction === 'desc' ? '-' : ''}${defaultSort.key}` };
        Object.entries(filterValues).forEach(([key, value]) => {
          if (value !== '' && value !== null && value !== undefined) {
            params[key] = value;
          }
        });
        const response = await api.list(params);
        const items = Array.isArray(response) ? response : (response.results || []);
        setData(items.map(transformRowData));
        setTotalCount(response.count || items.length);
      } catch (err) {
        setError(err.message || 'Erro ao carregar dados');
      } finally {
        setLoading(false);
      }
    }, [api, filterValues, pageSize, defaultSort, transformRowData]);

    useEffect(() => {
      fetchData(currentPage);
    }, [fetchData, currentPage]);

    const handleFilterChange = (key, value) => {
      setFilterValues(prev => ({ ...prev, [key]: value }));
      setCurrentPage(1);
    };

    const openCreateModal = () => {
      setFormData(getInitialFormData());
      setFormErrors({});
      setSelectedItem(null);
      setModalMode('create');
      setModalOpen(true);
    };

    const openEditModal = (item) => {
      setFormData({ ...getInitialFormData(), ...item });
      setFormErrors({});
      setSelectedItem(item);
      setModalMode('edit');
      setModalOpen(true);
    };

    const openViewModal = (item) => {
      setFormData({ ...getInitialFormData(), ...item });
      setFormErrors({});
      setSelectedItem(item);
      setModalMode('view');
      setModalOpen(true);
    };

    const closeModal = (refresh = false) => {
      setModalOpen(false);
      setSelectedItem(null);
      if (refresh) {
        fetchData(currentPage);
      }
    };

    const validateForm = () => {
      const errors = {};
      formFields.forEach(field => {
        if (field.required && !formData[field.name]) {
          errors[field.name] = `${field.label} é obrigatório`;
        }
        if (field.validate) {
          const fieldError = field.validate(formData[field.name], formData);
          if (fieldError) errors[field.name] = fieldError;
        }
      });
      setFormErrors(errors);
      return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      // Permission check
      if (modalMode === 'create' && !effectivePermissions.create) return;
      if (modalMode === 'edit' && !effectivePermissions.edit) return;

      setSubmitting(true);
      try {
        const submitData = transformSubmitData(formData);
        if (modalMode === 'create') {
          await api.create(submitData);
        } else {
          await api.update(selectedItem.id, submitData);
        }
        closeModal(true);
      } catch (err) {
        if (err.data && typeof err.data === 'object') {
          const fieldErrors = {};
          Object.entries(err.data).forEach(([key, value]) => {
            if (Array.isArray(value)) fieldErrors[key] = value[0];
            else fieldErrors[key] = value;
          });
          setFormErrors(fieldErrors);
        } else {
          setFormErrors({ general: err.message });
        }
      } finally {
        setSubmitting(false);
      }
    };

    const handleDelete = async (item) => {
      if (!effectivePermissions.delete) return;
      if (!window.confirm(`Tem certeza que deseja excluir este ${entityName}?`)) return;
      try {
        await api.delete(item.id);
        fetchData(currentPage);
      } catch (err) {
        alert(err.message || 'Erro ao excluir');
      }
    };

    const renderFilterInputs = () => {
      return filters.map(filter => (
        <div key={filter.name} className="filter-input">
          {filter.type === 'select' ? (
            <Select
              label={filter.label}
              id={filter.name}
              value={filterValues[filter.name] || ''}
              onChange={e => handleFilterChange(filter.name, e.target.value)}
              options={filter.options}
              placeholder={filter.placeholder}
            />
          ) : (
            <Input
              label={filter.label}
              id={filter.name}
              type={filter.type || 'text'}
              value={filterValues[filter.name] || ''}
              onChange={e => handleFilterChange(filter.name, e.target.value)}
              placeholder={filter.placeholder}
            />
          )}
        </div>
      ));
    };

    const renderFormFields = () => {
      return formFields.map(field => {
        const fieldError = formErrors[field.name];
        const fieldValue = formData[field.name];
        const isDisabled = modalMode === 'view' || field.disabled;

        const commonProps = {
          id: field.name,
          label: field.label,
          error: fieldError,
          helperText: field.helperText,
          required: field.required && modalMode !== 'view',
          disabled: isDisabled,
          value: fieldValue,
          onChange: e => setFormData(prev => ({
            ...prev,
            [field.name]: field.type === 'number' ? (e.target.value ? Number(e.target.value) : null) : e.target.value
          })),
        };

        switch (field.type) {
          case 'select':
            return <Select key={field.name} options={field.options} placeholder={field.placeholder} {...commonProps} />;
          case 'textarea':
            return <textarea key={field.name} className="form-input" rows={field.rows || 3} {...commonProps} />;
          case 'file':
            return <input key={field.name} type="file" className="form-input" {...commonProps} />;
          case 'number':
            return <Input key={field.name} type="number" step={field.step} min={field.min} max={field.max} {...commonProps} />;
          default:
            return <Input key={field.name} type={field.type || 'text'} placeholder={field.placeholder} {...commonProps} />;
        }
      });
    };

    const modalTitle = {
      create: `Novo ${entityName}`,
      edit: `Editar ${entityName}`,
      view: `Detalhes do ${entityName}`,
    }[modalMode];

    const tableColumns = columns.map(col => ({
      ...col,
      render: col.render || (val => val),
    }));

    // Render custom modal if provided, otherwise use built-in
    const renderModal = () => {
      if (!modalOpen) return null;

      if (CustomModal) {
        return (
          <CustomModal
            isOpen={modalOpen}
            onClose={closeModal}
            initialData={selectedItem}
            mode={modalMode}
          />
        );
      }

      // Built-in modal
      return (
        <Modal
          isOpen={modalOpen}
          onClose={closeModal}
          title={modalTitle}
          size="lg"
          showClose={modalMode !== 'view'}
        >
          <form onSubmit={handleSubmit} className="crud-form" noValidate>
            <div className="form-grid">
              {renderFormFields()}
            </div>
            {formErrors.general && (
              <div className="form-error general">{formErrors.general}</div>
            )}
            <div className="form-actions">
              <Button type="button" variant="secondary" onClick={closeModal}>
                Cancelar
              </Button>
              {(modalMode === 'create' || modalMode === 'edit') && (
                <Button type="submit" variant="primary" loading={submitting}>
                  {modalMode === 'create' ? 'Criar' : 'Salvar'}
                </Button>
              )}
            </div>
          </form>
        </Modal>
      );
    };

    return (
      <div className="crud-page">
        <PageHeader
          title={entityNamePlural}
          subtitle={`Gerencie os ${entityNamePlural.toLowerCase()} do sistema`}
          breadcrumb={[
            { label: 'Dashboard', path: '/dashboard' },
            { label: entityNamePlural },
          ]}
          actions={
            effectivePermissions.create && (
              <Button onClick={openCreateModal} variant="primary">
                + Novo {entityName}
              </Button>
            )
          }
        />

        {error && <div className="alert alert-error">{error}</div>}

        {filters.length > 0 && (
          <div className="filters-panel">
            <div className="filters-grid">
              {renderFilterInputs()}
            </div>
          </div>
        )}

        <DataTable
          columns={tableColumns}
          data={data}
          keyField="id"
          loading={loading}
          emptyMessage={`Nenhum ${entityName.toLowerCase()} encontrado`}
          onRowClick={effectivePermissions.edit ? openEditModal : (effectivePermissions.view ? openViewModal : undefined)}
          sortable
          defaultSort={defaultSort}
          pagination
          pageSize={pageSize}
          className="crud-table"
        />

        {renderModal()}

        {effectivePermissions.delete && effectivePermissions.edit && selectedItem && modalMode === 'view' && !CustomModal && (
          <div className="view-actions">
            <Button variant="outline" onClick={() => { setModalMode('edit'); setFormErrors({}); }}>
              Editar
            </Button>
            <Button variant="danger" onClick={() => { closeModal(); handleDelete(selectedItem); }}>
              Excluir
            </Button>
          </div>
        )}
      </div>
    );
  };
}