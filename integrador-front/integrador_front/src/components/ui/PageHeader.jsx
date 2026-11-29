import Button from './Button';
import './PageHeader.css';

export default function PageHeader({
  title,
  subtitle,
  actions = [],
  breadcrumb = [],
}) {
  return (
    <header className="page-header">
      <div className="header-content">
        <nav className="breadcrumb" aria-label="Navegação">
          <ol>
            {breadcrumb.map((item, i) => (
              <li key={item.path || i}>
                {item.path ? (
                  <a href={item.path}>{item.label}</a>
                ) : (
                  <span aria-current="page">{item.label}</span>
                )}
                {i < breadcrumb.length - 1 && <span className="breadcrumb-separator">/</span>}
              </li>
            ))}
          </ol>
        </nav>
        <div className="header-titles">
          <h1 className="page-title">{title}</h1>
          {subtitle && <p className="page-subtitle">{subtitle}</p>}
        </div>
      </div>
      <div className="header-actions">
        {actions}
      </div>
    </header>
  );
}