import { useState, useEffect } from 'react';
import { createCrudPage } from '../../components/ui/CrudPage';
import api from '../../services/api';

const columns = [
  { key: 'id', label: 'ID', width: '60px', align: 'center' },
  { key: 'tipo_display', label: 'Tipo', sortable: true },
  { key: 'unidade_medida_display', label: 'Unidade', sortable: true },
  { key: 'modelo_nome', label: 'Modelo', sortable: true },
  { key: 'microcontrolador_mac', label: 'Microcontrolador', sortable: true },
  { key: 'data_cadastro', label: 'Cadastrado em', sortable: true, render: v => v ? new Date(v).toLocaleString('pt-BR') : '-' },
  { key: 'is_active', label: 'Status', sortable: true, render: v => v ? <span className="badge badge-active">Ativo</span> : <span className="badge badge-inactive">Inativo</span> },
];

const formFields = [
  { name: 'modelo', label: 'Modelo de sensor', type: 'select', required: true, options: [], helperText: 'Selecione o modelo de sensor' },
  { name: 'microcontrolador', label: 'Microcontrolador', type: 'select', required: true, options: [], helperText: 'Selecione o microcontrolador' },
  { name: 'tipo', label: 'Tipo de sensor', type: 'select', required: true, options: [
    { value: 'TEMP', label: 'Temperatura' },
    { value: 'UMID', label: 'Umidade' },
    { value: 'LUMI', label: 'Luminosidade' },
    { value: 'PASS', label: 'Contagem de passagens' },
  ], helperText: 'Define a unidade de medida automaticamente' },
  { name: 'unidade_medida', label: 'Unidade de medida', type: 'select', required: true, options: [
    { value: 'C', label: '°C (Graus Celsius)' },
    { value: '%', label: '% (Porcentagem)' },
    { value: 'LUX', label: 'Lux' },
    { value: 'UN', label: 'Unidades' },
  ], helperText: 'Deve corresponder ao tipo: TEMP→C, UMID→%, LUMI→LUX, PASS→UN' },
  { name: 'is_active', label: 'Ativo', type: 'select', required: true, options: [
    { value: true, label: 'Sim' },
    { value: false, label: 'Não' },
  ]},
];

function SensoresPageContent() {
  const [modeloOptions, setModeloOptions] = useState([]);
  const [microOptions, setMicroOptions] = useState([]);

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const [modelos, micros] = await Promise.all([
          api.listModelosSensor({ ordering: 'nome' }),
          api.listMicrocontroladores({ is_active: 'true', ordering: 'mac_address' }),
        ]);
        setModeloOptions((Array.isArray(modelos) ? modelos : modelos.results || []).map(m => ({ value: m.id, label: `${m.nome} (${m.fabricante || 'sem fabricante'})` })));
        setMicroOptions((Array.isArray(micros) ? micros : micros.results || []).map(m => ({ value: m.id, label: `${m.mac_address} - ${m.modelo_nome} (${m.local_nome})` })));
      } catch (err) {
        console.error('Erro ao carregar opções:', err);
      }
    };
    loadOptions();
  }, []);

  const dynamicFormFields = formFields.map(field => {
    if (field.name === 'modelo') return { ...field, options: modeloOptions };
    if (field.name === 'microcontrolador') return { ...field, options: microOptions };
    return field;
  });

  const CrudPage = createCrudPage({
    entityName: 'Sensor',
    entityNamePlural: 'Sensores',
    api: {
      list: (params) => api.listSensores(params),
      create: (data) => api.createSensor(data),
      update: (id, data) => api.updateSensor(id, data),
      delete: (id) => api.deleteSensor(id),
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
        { value: 'tipo', label: 'Tipo' },
        { value: 'unidade_medida', label: 'Unidade' },
        { value: 'modelo_nome', label: 'Modelo' },
        { value: 'microcontrolador_mac', label: 'Microcontrolador' },
        { value: 'data_cadastro', label: 'Data cadastro' },
        { value: 'is_active', label: 'Status' },
        { value: '-id', label: 'ID (decrescente)' },
      ]},
    ],
  });

  return <CrudPage />;
}

export default SensoresPageContent;