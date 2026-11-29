import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import api from '../../services/api';
import './UserProfilePage.css';

export default function UserProfilePage() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login');
      return;
    }
    if (user) {
      fetchProfile();
    }
  }, [user, isAuthenticated, authLoading]);

  const fetchProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.getCurrentUser();
      setProfile(response);
    } catch (err) {
      setError(err.message || 'Erro ao carregar perfil');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    // Redirect to admin user edit page if admin, otherwise just show message
    if (user?.tipo_usuario === 'ADMIN') {
      navigate(`/usuarios/${user.id}`);
    } else {
      alert('Apenas administradores podem editar usuários. Entre em contato com o administrador do sistema.');
    }
  };

  if (authLoading || loading) {
    return (
      <div className="user-profile-page">
        <div className="loading-screen">
          <div className="spinner"></div>
          <p>Carregando perfil...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="user-profile-page">
        <PageHeader
          title="Meu Perfil"
          breadcrumb={[
            { label: 'Dashboard', path: '/dashboard' },
            { label: 'Meu Perfil' },
          ]}
        />
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="user-profile-page">
        <PageHeader
          title="Meu Perfil"
          breadcrumb={[
            { label: 'Dashboard', path: '/dashboard' },
            { label: 'Meu Perfil' },
          ]}
        />
        <div className="alert alert-error">Perfil não encontrado</div>
      </div>
    );
  }

  return (
    <div className="user-profile-page">
      <PageHeader
        title="Meu Perfil"
        subtitle="Visualize e gerencie suas informações de conta"
        breadcrumb={[
          { label: 'Dashboard', path: '/dashboard' },
          { label: 'Meu Perfil' },
        ]}
        actions={
          <Button variant="outline" onClick={handleEdit}>
            Editar Perfil
          </Button>
        }
      />

      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {profile.foto_perfil ? (
              <img src={profile.foto_perfil} alt={profile.username} />
            ) : (
              <span className="avatar-placeholder">👤</span>
            )}
          </div>
          <div className="profile-basic">
            <h2>{profile.first_name} {profile.last_name}</h2>
            <p className="username">@{profile.username}</p>
            <span className={`role-badge ${profile.tipo_usuario?.toLowerCase()}`}>
              {profile.tipo_usuario === 'ADMIN' ? 'Administrador' : 'Usuário'}
            </span>
          </div>
        </div>

        <div className="profile-details">
          <div className="detail-section">
            <h3>Informações da Conta</h3>
            <dl className="detail-grid">
              <div className="detail-item">
                <dt>E-mail</dt>
                <dd>{profile.email || 'Não informado'}</dd>
              </div>
              <div className="detail-item">
                <dt>Nome de usuário</dt>
                <dd>{profile.username}</dd>
              </div>
              <div className="detail-item">
                <dt>Nome completo</dt>
                <dd>{profile.first_name} {profile.last_name}</dd>
              </div>
              <div className="detail-item">
                <dt>Perfil</dt>
                <dd>
                  <span className={`role-badge ${profile.tipo_usuario?.toLowerCase()}`}>
                    {profile.tipo_usuario === 'ADMIN' ? 'Administrador' : 'Usuário'}
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="detail-section">
            <h3>Permissões</h3>
            <ul className="permissions-list">
              {profile.tipo_usuario === 'ADMIN' ? (
                <>
                  <li>✓ Visualizar todos os dashboards e relatórios</li>
                  <li>✓ Gerenciar usuários (criar, editar, excluir)</li>
                  <li>✓ Gerenciar sensores, microcontroladores e modelos</li>
                  <li>✓ Gerenciar locais e manutenções</li>
                  <li>✓ Acessar logs de auditoria</li>
                </>
              ) : (
                <>
                  <li>✓ Visualizar dashboard de sensores</li>
                  <li>✓ Visualizar leituras de sensores</li>
                  <li>✓ Visualizar manutenções</li>
                  <li>✗ Gerenciar usuários</li>
                  <li>✗ Gerenciar configurações do sistema</li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}