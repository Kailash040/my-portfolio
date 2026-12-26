import Icon from './Icon';
const variants = {
  primary: 'text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 shadow-lg shadow-indigo-500/25',
  glass: 'glass-card',
};
export default function Button({ href, variant = 'primary', icon, children, className = '', ...props }) {
  const Tag = href ? 'a' : 'button';
  const external = href?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <Tag href={href} {...external} {...props} className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold hover:-translate-y-0.5 transition-all ${variants[variant]} ${className}`}>
      {icon && <Icon name={icon} />}
      {children}
    </Tag>
  );
}
