import { useState, useEffect } from 'react';
import { createCrudPage } from '../../components/ui/CrudPage';
import api from '../../services/api';

const columns = [
  { key: 'id', label: 'ID', width: '70px', align: 'center' },
  { key: 'sensor_tipo', label: 'Tipo Sensor', sortable: true },
  { key: 'modelo_sensor_nome', label: 'Modelo', sortable: true },
  { key: 'microcontrolador_mac', label: 'Microcontrolador', sortable: true },
  { key: 'valor', label: 'Valor', sortable: true, align: 'right', render: v => <strong>{v}</strong> },
  { key: 'sensor_unidade', label: 'Unidade', align: 'center' },
  { key: 'data_hora', label: 'Data/Hora Leitura', sortable: true, render: v => v ? new Date(v).toLocaleString('pt-BR') : '-' },
  { key: 'criado_em', label: 'Registrado em', sortable: true, render: v => v ? new Date(v).toLocaleString('pt-BR') : '-' },
];

const formFields = [
  { name: 'sensor', label: 'Sensor', type: 'select', required: true, options: [], helperText: 'Selecione o sensor (deve estar ativo)' },
  { name: 'valor', label: 'Valor medido', type: 'number', required: true, step: '0.0001', placeholder: 'Ex: 23.5000' },
  { name: 'data_hora', label: 'Data/Hora da medição', type: 'datetime-local', required: true, helperText: 'Momento da medição' },
];

function LeiturasPageContent() {
  const [sensorOptions, setSensorOptions] = useState([]);

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const sensores = await api.listSensores({ is_active: 'true', ordering: 'id' });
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
    // Converter datetime-local para ISO string
    if (data.data_hora) {
      const dt = new Date(data.data_hora);
      data.data_hora = dt.toISOString();
    }
    // Converter sensor para número
    if (data.sensor) {
      data.sensor = Number(data.sensor);
    }
    if (data.valor !== undefined && data.valor !== null) {
      data.valor = String(data.valor);
    }
    return data;
  };

  const CrudPage = createCrudPage({
    entityName: 'Leitura',
    entityNamePlural: 'Leituras',
    api: {
      list: (params) => api.listLeituras(params),
      create: (data) => api.createLeitura(data),
      update: (id, data) => api.updateLeitura(id, data),
      delete: (id) => api.deleteLeitura(id),
    },
    columns,
    formFields: dynamicFormFields,
    transformSubmitData,
    permissions: { create: true, edit: true, delete: true, view: true },
    defaultSort: { key: 'data_hora', direction: 'desc' },
    filters: [
      { name: 'sensor', label: 'Sensor', type: 'select', options: sensorOptions.map(s => ({ value: s.value, label: s.label })).filter((v, i, a) => a.findIndex(t => t.value === v.value) === i) },
      { name: 'local', label: 'Local', type: 'number', placeholder: 'ID do local' },
      { name: 'data_inicio', label: 'Data início', type: 'date' },
      { name: 'data_fim', label: 'Data fim', type: 'date' },
      { name: 'ordering', label: 'Ordenar por', type: 'select', options: [
        { value: '-data_hora', label: 'Mais recentes primeiro' },
        { value: 'data_hora', label: 'Mais antigas primeiro' },
        { value: '-valor', label: 'Maior valor' },
        { value: 'valor', label: 'Menor valor' },
        { value: 'sensor', label: 'Sensor' },
        { value: 'criado_em', label: 'Registrado em' },
      ]},
    ],
  });

  return <CrudPage />;
}

export default LeiturasPageContent;