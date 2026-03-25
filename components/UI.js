export function Card({ 
  children, 
  title, 
  subtitle, 
  className = '', 
  headerClassName = '',
  bodyClassName = '',
  ...props 
}) {
  return (
    <div 
      className={`bg-white rounded-2xl shadow-lg border border-secondary-200 overflow-hidden transition-all duration-300 hover:shadow-xl ${className}`}
      {...props}
    >
      {(title || subtitle) && (
        <div className={`px-6 py-4 border-b border-secondary-200 bg-gradient-to-r from-secondary-50 to-primary-50 ${headerClassName}`}>
          {title && (
            <h3 className="text-lg font-semibold text-secondary-900">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-sm text-secondary-600 mt-1">
              {subtitle}
            </p>
          )}
        </div>
      )}
      <div className={`px-6 py-4 ${bodyClassName}`}>
        {children}
      </div>
    </div>
  );
}

export function Badge({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '' 
}) {
  const variants = {
    primary: 'bg-primary-100 text-primary-800 border-primary-200',
    secondary: 'bg-secondary-100 text-secondary-800 border-secondary-200',
    success: 'bg-success-100 text-success-800 border-success-200',
    warning: 'bg-warning-100 text-warning-800 border-warning-200',
    error: 'bg-error-100 text-error-800 border-error-200',
    accent: 'bg-accent-100 text-accent-800 border-accent-200'
  };
  
  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  };
  
  return (
    <span className={`inline-flex items-center font-medium rounded-full border ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
}

export function Alert({ 
  children, 
  variant = 'info', 
  title,
  className = '' 
}) {
  const variants = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    success: 'bg-success-50 border-success-200 text-success-800',
    warning: 'bg-warning-50 border-warning-200 text-warning-800',
    error: 'bg-error-50 border-error-200 text-error-800'
  };
  
  return (
    <div className={`rounded-xl border p-4 ${variants[variant]} ${className}`}>
      {title && (
        <h4 className="font-semibold mb-2">{title}</h4>
      )}
      <div className="text-sm">{children}</div>
    </div>
  );
}