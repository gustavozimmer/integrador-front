import { createCrudPage } from '../../components/ui/CrudPage';
import UserFormModal from './UserFormModal';
import api from '../../services/api';

const columns = [
  { key: 'id', label: 'ID', width: '60px', align: 'center' },
  { key: 'username', label: 'Usuário', sortable: true },
  { key: 'first_name', label: 'Nome', sortable: true },
  { key: 'last_name', label: 'Sobrenome', sortable: true },
  { key: 'email', label: 'E-mail', sortable: true },
  { key: 'tipo_usuario', label: 'Perfil', sortable: true, render: v => v === 'ADMIN' ? <span className="badge badge-admin">Admin</span> : <span className="badge badge-user">Usuário</span> },
  { key: 'foto_perfil', label: 'Foto', render: v => v ? <img src={v} alt="Foto" style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} /> : '-' },
];

// Minimal formFields just for validation reference (not rendered - CustomModal handles UI)
const formFields = [
  { name: 'username', label: 'Nome de usuário', type: 'text', required: true },
  { name: 'first_name', label: 'Primeiro nome', type: 'text', required: true },
  { name: 'last_name', label: 'Sobrenome', type: 'text', required: true },
  { name: 'email', label: 'E-mail', type: 'email', required: true },
  { name: 'tipo_usuario', label: 'Perfil', type: 'select', required: true },
];

const transformSubmitData = (data) => {
  const formData = new FormData();
  Object.entries(data).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      formData.append(key, value);
    }
  });
  return formData;
};

const transformRowData = (row) => ({
  ...row,
  foto_perfil: row.foto_perfil || null,
});

const UsuariosPage = createCrudPage({
  entityName: 'Usuário',
  entityNamePlural: 'Usuários',
  api: {
    list: (params) => api.listUsers(params),
    create: (data) => api.createUser(data),
    update: (id, data) => api.updateUser(id, data),
    delete: (id) => api.deleteUser(id),
  },
  columns,
  formFields,
  transformSubmitData,
  transformRowData,
  permissions: { create: true, edit: true, delete: true, view: true },
  defaultSort: { key: 'id', direction: 'asc' },
  filters: [
    { name: 'ordering', label: 'Ordenar por', type: 'select', options: [
      { value: 'id', label: 'ID' },
      { value: 'username', label: 'Usuário' },
      { value: 'first_name', label: 'Nome' },
      { value: 'email', label: 'E-mail' },
      { value: 'tipo_usuario', label: 'Perfil' },
      { value: '-id', label: 'ID (decrescente)' },
    ]},
  ],
  CustomModal: UserFormModal,
});

export default UsuariosPage;