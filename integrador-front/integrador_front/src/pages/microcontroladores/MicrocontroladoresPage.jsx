import { useState, useEffect } from 'react';
import { createCrudPage } from '../../components/ui/CrudPage';
import api from '../../services/api';

const columns = [
  { key: 'id', label: 'ID', width: '60px', align: 'center' },
  { key: 'mac_address', label: 'MAC Address', sortable: true },
  { key: 'modelo_nome', label: 'Modelo', sortable: true },
  { key: 'local_nome', label: 'Local', sortable: true },
  { key: 'latitude', label: 'Latitude', align: 'center', render: v => v || '-' },
  { key: 'longitude', label: 'Longitude', align: 'center', render: v => v || '-' },
  { key: 'data_cadastro', label: 'Cadastrado em', sortable: true, render: v => v ? new Date(v).toLocaleString('pt-BR') : '-' },
  { key: 'is_active', label: 'Status', sortable: true, render: v => v ? <span className="badge badge-active">Ativo</span> : <span className="badge badge-inactive">Inativo</span> },
];

const formFields = [
  { name: 'modelo', label: 'Modelo de equipamento', type: 'select', required: true, options: [], helperText: 'Selecione o modelo' },
  { name: 'local', label: 'Local', type: 'select', required: true, options: [], helperText: 'Selecione o local' },
  { name: 'mac_address', label: 'Endereço MAC', type: 'text', required: true, placeholder: 'AA:BB:CC:DD:EE:FF', helperText: 'Formato: XX:XX:XX:XX:XX:XX (hexadecimal)' },
  { name: 'latitude', label: 'Latitude', type: 'number', required: true, step: '0.000001', min: -90, max: 90, placeholder: '-23.550520' },
  { name: 'longitude', label: 'Longitude', type: 'number', required: true, step: '0.000001', min: -180, max: 180, placeholder: '-46.633308' },
  { name: 'observacoes', label: 'Observações', type: 'textarea', rows: 3, placeholder: 'Observações livres' },
  { name: 'is_active', label: 'Ativo', type: 'select', required: true, options: [
    { value: true, label: 'Sim' },
    { value: false, label: 'Não' },
  ]},
];

function MicrocontroladoresPageContent() {
  const [modeloOptions, setModeloOptions] = useState([]);
  const [localOptions, setLocalOptions] = useState([]);

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const [modelos, locais] = await Promise.all([
          api.listModelosEquipamento({ ordering: 'nome' }),
          api.listLocais({ ordering: 'nome' }),
        ]);
        setModeloOptions((Array.isArray(modelos) ? modelos : modelos.results || []).map(m => ({ value: m.id, label: m.nome })));
        setLocalOptions((Array.isArray(locais) ? locais : locais.results || []).map(l => ({ value: l.id, label: l.nome })));
      } catch (err) {
        console.error('Erro ao carregar opções:', err);
      }
    };
    loadOptions();
  }, []);

  // We need to override the formFields with the dynamic options
  const dynamicFormFields = formFields.map(field => {
    if (field.name === 'modelo') return { ...field, options: modeloOptions };
    if (field.name === 'local') return { ...field, options: localOptions };
    return field;
  });

  const CrudPage = createCrudPage({
    entityName: 'Microcontrolador',
    entityNamePlural: 'Microcontroladores',
    api: {
      list: (params) => api.listMicrocontroladores(params),
      create: (data) => api.createMicrocontrolador(data),
      update: (id, data) => api.updateMicrocontrolador(id, data),
      delete: (id) => api.deleteMicrocontrolador(id),
    },
    columns,
    formFields: dynamicFormFields,
    permissions: { create: true, edit: true, delete: true, view: true },
    defaultSort: { key: 'id', direction: 'asc' },
    filters: [
      { name: 'is_active', label: 'Status', type: 'select', options: [
        { value: 'true', label: 'Ativos' },
        { value: 'false', label: 'Inativos' },
      ]},
      { name: 'ordering', label: 'Ordenar por', type: 'select', options: [
        { value: 'id', label: 'ID' },
        { value: 'mac_address', label: 'MAC Address' },
        { value: 'modelo_nome', label: 'Modelo' },
        { value: 'local_nome', label: 'Local' },
        { value: 'data_cadastro', label: 'Data cadastro' },
        { value: 'is_active', label: 'Status' },
        { value: '-id', label: 'ID (decrescente)' },
      ]},
    ],
  });

  return <CrudPage />;
}

export default MicrocontroladoresPageContent;