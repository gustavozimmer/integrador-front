import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import api from '../../services/api';
import './UserFormModal.css';

export default function UserFormModal({
  isOpen,
  onClose,
  initialData = null,
  mode = 'create', // 'create' | 'edit' | 'view'
}) {
  const navigate = useNavigate();
  const isEditing = mode === 'edit';
  const isViewing = mode === 'view';
  const isCreating = mode === 'create';

  const [formData, setFormData] = useState({
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    tipo_usuario: 'USER',
    senha: '',
    foto_perfil: null,
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(null);

  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({
        ...prev,
        username: initialData.username || '',
        first_name: initialData.first_name || '',
        last_name: initialData.last_name || '',
        email: initialData.email || '',
        tipo_usuario: initialData.tipo_usuario || 'USER',
        senha: isCreating ? '' : '', // nunca preenche senha existente
      }));
      if (initialData.foto_perfil) {
        setAvatarPreview(initialData.foto_perfil);
      }
    } else if (isCreating) {
      // Reset para criação
      setFormData({
        username: '',
        first_name: '',
        last_name: '',
        email: '',
        tipo_usuario: 'USER',
        senha: '',
        foto_perfil: null,
      });
      setAvatarPreview(null);
    }
    setFormErrors({});
  }, [initialData, isOpen, isCreating]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === 'file' && files?.[0]) {
      const file = files[0];
      setFormData(prev => ({ ...prev, foto_perfil: file }));
      const reader = new FileReader();
      reader.onload = (ev) => setAvatarPreview(ev.target.result);
      reader.readAsDataURL(file);
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    // Limpar erro ao digitar
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const removeAvatar = () => {
    setFormData(prev => ({ ...prev, foto_perfil: null }));
    setAvatarPreview(null);
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.username.trim()) errors.username = 'Nome de usuário é obrigatório';
    if (!formData.first_name.trim()) errors.first_name = 'Primeiro nome é obrigatório';
    if (!formData.last_name.trim()) errors.last_name = 'Sobrenome é obrigatório';
    if (!formData.email.trim()) errors.email = 'E-mail é obrigatório';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = 'E-mail inválido';
    if (isCreating && !formData.senha) errors.senha = 'Senha é obrigatória';
    if (formData.senha && formData.senha.length < 8) errors.senha = 'Senha deve ter no mínimo 8 caracteres';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== '') {
          formDataToSend.append(key, value);
        }
      });

      if (isEditing && initialData?.id) {
        await api.updateUser(initialData.id, formDataToSend);
      } else {
        await api.createUser(formDataToSend);
      }
      onClose(true); // true = refresh list
    } catch (err) {
      if (err.data && typeof err.data === 'object') {
        const fieldErrors = {};
        Object.entries(err.data).forEach(([key, value]) => {
          fieldErrors[key] = Array.isArray(value) ? value[0] : value;
        });
        setFormErrors(fieldErrors);
      } else {
        setFormErrors({ general: err.message || 'Erro ao salvar usuário' });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!initialData?.id) return;
    if (!window.confirm(`Tem certeza que deseja excluir o usuário "${initialData.username}"?`)) return;

    try {
      await api.deleteUser(initialData.id);
      onClose(true);
    } catch (err) {
      alert(err.message || 'Erro ao excluir usuário');
    }
  };

  const modalTitle = isViewing ? 'Detalhes do Usuário' : (isEditing ? 'Editar Usuário' : 'Novo Usuário');

  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => !submitting && onClose(false)}
      title={modalTitle}
      size="lg"
      showClose={!isViewing}
    >
      <form onSubmit={handleSubmit} className="user-form" noValidate>
        {formErrors.general && <div className="form-error general">{formErrors.general}</div>}

        <div className="form-grid">
          <div className="avatar-section">
            <div className="avatar-preview-wrapper">
              {avatarPreview ? (
                <img src={avatarPreview} alt="Preview" className="avatar-preview" />
              ) : (
                <div className="avatar-placeholder">👤</div>
              )}
            </div>
            {!isViewing && (
              <div className="avatar-actions">
                <label className="btn btn-secondary btn-sm avatar-upload-btn">
                  {avatarPreview ? 'Trocar foto' : 'Adicionar foto'}
                  <input type="file" name="foto_perfil" accept="image/*" onChange={handleChange} hidden />
                </label>
                {avatarPreview && (
                  <button type="button" className="btn btn-outline btn-sm" onClick={removeAvatar}>
                    Remover
                  </button>
                )}
              </div>
            )}
            {isViewing && !avatarPreview && <p className="avatar-hint">Sem foto de perfil</p>}
          </div>

          <div className="form-fields">
            <Input
              label="Nome de usuário"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              error={formErrors.username}
              required
              disabled={isViewing}
              placeholder="Ex: maria.silva"
              helperText="Nome de login único"
            />

            <Input
              label="Primeiro nome"
              name="first_name"
              type="text"
              value={formData.first_name}
              onChange={handleChange}
              error={formErrors.first_name}
              required
              disabled={isViewing}
            />

            <Input
              label="Sobrenome"
              name="last_name"
              type="text"
              value={formData.last_name}
              onChange={handleChange}
              error={formErrors.last_name}
              required
              disabled={isViewing}
            />

            <Input
              label="E-mail"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={formErrors.email}
              required
              disabled={isViewing}
              placeholder="Ex: maria@exemplo.com"
            />

            <Select
              label="Perfil"
              name="tipo_usuario"
              value={formData.tipo_usuario}
              onChange={handleChange}
              error={formErrors.tipo_usuario}
              required
              disabled={isViewing}
              options={[
                { value: 'USER', label: 'Usuário (somente leitura)' },
                { value: 'ADMIN', label: 'Administrador (CRUD completo)' },
              ]}
              placeholder="Selecione o perfil"
            />

            <Input
              label={isEditing ? 'Nova senha' : 'Senha'}
              name="senha"
              type={passwordVisible ? 'text' : 'password'}
              value={formData.senha}
              onChange={handleChange}
              error={formErrors.senha}
              required={isCreating}
              disabled={isViewing}
              placeholder={isEditing ? 'Deixe em branco para manter a atual' : 'Mínimo 8 caracteres'}
              helperText={isEditing ? 'Deixe em branco para não alterar a senha' : 'Mínimo 8 caracteres'}
              inputProps={{
                onKeyDown: (e) => { if (e.key === 'Enter') e.preventDefault(); }
              }}
            />
          </div>
        </div>

        <div className="form-actions">
          <Button type="button" variant="secondary" onClick={() => onClose(false)} disabled={submitting}>
            {isViewing ? 'Fechar' : 'Cancelar'}
          </Button>

          {isViewing && initialData?.id && (
            <Button type="button" variant="outline" onClick={() => onClose('edit')}>
              Editar
            </Button>
          )}

          {isViewing && initialData?.id && (
            <Button type="button" variant="danger" onClick={handleDelete}>
              Excluir
            </Button>
          )}

          {(isCreating || isEditing) && (
            <Button type="submit" variant="primary" loading={submitting}>
              {isCreating ? 'Criar Usuário' : 'Salvar Alterações'}
            </Button>
          )}
        </div>

        {!isViewing && (
          <button
            type="button"
            className="password-toggle"
            onClick={() => setPasswordVisible(!passwordVisible)}
            onMouseDown={e => e.preventDefault()}
          >
            {passwordVisible ? '🙈 Ocultar' : '👁 Mostrar'} senha
          </button>
        )}
      </form>
    </Modal>
  );
}