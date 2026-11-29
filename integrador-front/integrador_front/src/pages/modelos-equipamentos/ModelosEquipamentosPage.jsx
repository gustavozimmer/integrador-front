import { createCrudPage } from '../../components/ui/CrudPage';
import api from '../../services/api';

const columns = [
  { key: 'id', label: 'ID', width: '60px', align: 'center' },
  { key: 'nome', label: 'Nome', sortable: true },
  { key: 'fabricante', label: 'Fabricante', sortable: true, render: v => v || '-' },
  { key: 'descricao', label: 'Descrição', render: v => v || '-' },
];

const formFields = [
  { name: 'nome', label: 'Nome do modelo', type: 'text', required: true, placeholder: 'Ex: ESP32-WROOM' },
  { name: 'fabricante', label: 'Fabricante', type: 'text', placeholder: 'Ex: Espressif' },
  { name: 'descricao', label: 'Descrição', type: 'textarea', rows: 3, placeholder: 'Descrição livre do modelo' },
];

const ModelosEquipamentosPage = createCrudPage({
  entityName: 'Modelo de Equipamento',
  entityNamePlural: 'Modelos de Equipamento',
  api: {
    list: (params) => api.listModelosEquipamento(params),
    create: (data) => api.createModeloEquipamento(data),
    update: (id, data) => api.updateModeloEquipamento(id, data),
    delete: (id) => api.deleteModeloEquipamento(id),
  },
  columns,
  formFields,
  permissions: { create: true, edit: true, delete: true, view: true },
  defaultSort: { key: 'nome', direction: 'asc' },
  filters: [
    { name: 'ordering', label: 'Ordenar por', type: 'select', options: [
      { value: 'nome', label: 'Nome (A-Z)' },
      { value: '-nome', label: 'Nome (Z-A)' },
      { value: 'fabricante', label: 'Fabricante' },
      { value: 'id', label: 'ID' },
    ]},
  ],
});

export default ModelosEquipamentosPage;