import { createCrudPage } from '../../components/ui/CrudPage';
import api from '../../services/api';

const columns = [
  { key: 'id', label: 'ID', width: '60px', align: 'center' },
  { key: 'nome', label: 'Nome', sortable: true },
  { key: 'fabricante', label: 'Fabricante', sortable: true, render: v => v || '-' },
  { key: 'descricao', label: 'Descrição', render: v => v || '-' },
];

const formFields = [
  { name: 'nome', label: 'Nome do modelo', type: 'text', required: true, placeholder: 'Ex: DHT22' },
  { name: 'fabricante', label: 'Fabricante', type: 'text', placeholder: 'Ex: Aosong' },
  { name: 'descricao', label: 'Descrição', type: 'textarea', rows: 3, placeholder: 'Descrição livre do modelo' },
];

const ModelosSensoresPage = createCrudPage({
  entityName: 'Modelo de Sensor',
  entityNamePlural: 'Modelos de Sensor',
  api: {
    list: (params) => api.listModelosSensor(params),
    create: (data) => api.createModeloSensor(data),
    update: (id, data) => api.updateModeloSensor(id, data),
    delete: (id) => api.deleteModeloSensor(id),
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

export default ModelosSensoresPage;