import './FullScreenLayout.css';

export function FullScreenLayout({ children }) {
  return (
    <div id="main-content" className="fullscreen-shell">
      {children}
    </div>
  );
}
