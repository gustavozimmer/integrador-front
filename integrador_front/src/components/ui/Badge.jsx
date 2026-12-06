export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'badge-default',
    success: 'badge-success',
    warning: 'badge-warning',
    danger: 'badge-danger',
    info: 'badge-info',
    admin: 'badge-admin',
    user: 'badge-user',
    active: 'badge-active',
    inactive: 'badge-inactive',
  };

  return (
    <span className={`badge ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}