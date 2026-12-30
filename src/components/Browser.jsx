import { Lock } from './Icons';

// A browser window drawn in HTML, used wherever a sample design is shown.
export default function Browser({ address, chip, className = '', children }) {
  return (
    <div className={`browser ${className}`}>
      <div className="browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span className="browser-url">
          <Lock /> <b>{address}</b>
        </span>
        {chip && <span className="browser-chip">{chip}</span>}
      </div>
      <div className="browser-view">{children}</div>
    </div>
  );
}
