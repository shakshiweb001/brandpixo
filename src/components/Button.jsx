import { Link } from 'react-router-dom';
import { useEnquiry } from '../lib/enquiry';

// One button for internal links, outside links and actions.
export default function Button({
  to,
  href,
  onClick,
  type = 'button',
  variant = 'solid',
  size = '',
  className = '',
  children,
  ...rest
}) {
  const classes = `btn btn-${variant} ${size ? `btn-${size}` : ''} ${className}`;
  if (to)
    return (
      <Link to={to} onClick={onClick} className={classes} {...rest}>
        {children}
      </Link>
    );
  if (href)
    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        {...(/^https?:/.test(href) && { target: '_blank', rel: 'noopener noreferrer' })}
        {...rest}
      >
        {children}
      </a>
    );
  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  );
}

// Opens the enquiry form. It is a real link to /contact, so it still works without JavaScript.
export function EnquireButton({ children, ...rest }) {
  const { open } = useEnquiry();
  return (
    <Button
      to="/contact"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        open();
      }}
      {...rest}
    >
      {children}
    </Button>
  );
}
