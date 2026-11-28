import type { PropsWithChildren } from 'react';

export function SiteShell({ children }: PropsWithChildren) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      {children}
    </div>
  );
}
