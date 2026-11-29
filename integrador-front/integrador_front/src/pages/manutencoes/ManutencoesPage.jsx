import { useState, useEffect } from 'react';
import { createCrudPage } from '../../components/ui/CrudPage';
import api from '../../services/api';

const columns = [
  { key: 'id', label: 'ID', width: '60px', align: 'center' },
  { key: 'sensor_tipo', label: 'Sensor', sortable: true, render: (v, row) => `${row.sensor_tipo} #${row.sensor} (${row.modelo_sensor_nome})` },
  { key: 'local_nome', label: 'Local', sortable: true },
  { key: 'data_manutencao', label: 'Data Manutenção', sortable: true, render: v => v ? new Date(v).toLocaleString('pt-BR') : '-' },
  { key: 'responsavel', label: 'Responsável', sortable: true },
  { key: 'descricao', label: 'Descrição', render: v => v ? (v.length > 50 ? v.substring(0, 50) + '...' : v) : '-' },
  { key: 'criado_em', label: 'Registrado em', sortable: true, render: v => v ? new Date(v).toLocaleString('pt-BR') : '-' },
];

const formFields = [
  { name: 'sensor', label: 'Sensor', type: 'select', required: true, options: [], helperText: 'Selecione o sensor' },
  { name: 'data_manutencao', label: 'Data/Hora da manutenção', type: 'datetime-local', required: true, helperText: 'Não pode ser no futuro' },
  { name: 'descricao', label: 'Descrição', type: 'textarea', required: true, rows: 3, placeholder: 'O que foi feito (ex: substituição, recalibração, limpeza)' },
  { name: 'responsavel', label: 'Responsável', type: 'text', required: true, placeholder: 'Nome de quem realizou a intervenção' },
];

function ManutencoesPageContent() {
  const [sensorOptions, setSensorOptions] = useState([]);

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const sensores = await api.listSensores({ ordering: 'id' });
        setSensorOptions((Array.isArray(sensores) ? sensores : sensores.results || []).map(s => ({
          value: s.id,
          label: `${s.tipo_display} #${s.id} - ${s.modelo_nome} (${s.microcontrolador_mac})`
        })));
      } catch (err) {
        console.error('Erro ao carregar sensores:', err);
      }
    };
    loadOptions();
  }, []);

  const dynamicFormFields = formFields.map(field => {
    if (field.name === 'sensor') return { ...field, options: sensorOptions };
    return field;
  });

  const transformSubmitData = (data) => {
    if (data.data_manutencao) {
      const dt = new Date(data.data_manutencao);
      data.data_manutencao = dt.toISOString();
    }
    if (data.sensor) {
      data.sensor = Number(data.sensor);
    }
    return data;
  };

  const CrudPage = createCrudPage({
    entityName: 'Manutenção',
    entityNamePlural: 'Manutenções',
    api: {
      list: (params) => api.listManutencoes(params),
      create: (data) => api.createManutencao(data),
      update: (id, data) => api.updateManutencao(id, data),
      delete: (id) => api.deleteManutencao(id),
    },
    columns,
    formFields: dynamicFormFields,
    transformSubmitData,
    permissions: { create: true, edit: true, delete: true, view: true },
    defaultSort: { key: 'data_manutencao', direction: 'desc' },
    filters: [
      { name: 'sensor', label: 'Sensor', type: 'select', options: sensorOptions.map(s => ({ value: s.value, label: s.label })).filter((v, i, a) => a.findIndex(t => t.value === v.value) === i) },
      { name: 'local', label: 'Local', type: 'number', placeholder: 'ID do local' },
      { name: 'responsavel', label: 'Responsável', type: 'text', placeholder: 'Nome (contém)' },
      { name: 'data_inicio', label: 'Data início', type: 'date' },
      { name: 'data_fim', label: 'Data fim', type: 'date' },
      { name: 'ordering', label: 'Ordenar por', type: 'select', options: [
        { value: '-data_manutencao', label: 'Mais recentes primeiro' },
        { value: 'data_manutencao', label: 'Mais antigas primeiro' },
        { value: 'responsavel', label: 'Responsável' },
        { value: 'sensor', label: 'Sensor' },
        { value: 'local_nome', label: 'Local' },
        { value: 'criado_em', label: 'Registrado em' },
      ]},
    ],
  });

  return <CrudPage />;
}

export default ManutencoesPageContent;