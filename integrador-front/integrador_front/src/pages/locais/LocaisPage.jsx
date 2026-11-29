import { createCrudPage } from '../../components/ui/CrudPage';
import api from '../../services/api';

const columns = [
  { key: 'id', label: 'ID', width: '60px', align: 'center' },
  { key: 'nome', label: 'Nome', sortable: true },
  { key: 'descricao', label: 'Descrição', render: v => v || '-' },
  { key: 'is_active', label: 'Status', sortable: true, render: v => v ? <span className="badge badge-active">Ativo</span> : <span className="badge badge-inactive">Inativo</span> },
];

const formFields = [
  { name: 'nome', label: 'Nome do local', type: 'text', required: true, placeholder: 'Ex: Laboratório 1' },
  { name: 'descricao', label: 'Descrição', type: 'textarea', rows: 3, placeholder: 'Descrição livre do local' },
  { name: 'is_active', label: 'Ativo', type: 'select', required: true, options: [
    { value: true, label: 'Sim' },
    { value: false, label: 'Não' },
  ]},
];

const LocaisPage = createCrudPage({
  entityName: 'Local',
  entityNamePlural: 'Locais',
  api: {
    list: (params) => api.listLocais(params),
    create: (data) => api.createLocal(data),
    update: (id, data) => api.updateLocal(id, data),
    delete: (id) => api.deleteLocal(id),
  },
  columns,
  formFields,
  permissions: { create: true, edit: true, delete: true, view: true },
  defaultSort: { key: 'nome', direction: 'asc' },
  filters: [
    { name: 'ordering', label: 'Ordenar por', type: 'select', options: [
      { value: 'nome', label: 'Nome (A-Z)' },
      { value: '-nome', label: 'Nome (Z-A)' },
      { value: 'is_active', label: 'Status' },
      { value: 'id', label: 'ID' },
    ]},
  ],
});

export default LocaisPage;