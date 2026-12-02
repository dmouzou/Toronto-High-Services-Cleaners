import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface RouterContextValue {
  pathname: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
});

const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

function isExternalHref(to: string): boolean {
  return (
    to.startsWith('http://') ||
    to.startsWith('https://') ||
    to.startsWith('tel:') ||
    to.startsWith('mailto:')
  );
}

function normalizePath(raw: string): string {
  const [pathOnly] = raw.split('#');
  const [clean] = pathOnly.split('?');
  if (!clean || clean === '/') return '/';
  const withLeading = clean.startsWith('/') ? clean : `/${clean}`;
  return withLeading.endsWith('/') ? withLeading.slice(0, -1) : withLeading;
}

function stripBasePath(rawPathname: string): string {
  if (BASE_PATH && (rawPathname === BASE_PATH || rawPathname.startsWith(`${BASE_PATH}/`))) {
    const stripped = rawPathname.slice(BASE_PATH.length);
    return normalizePath(stripped || '/');
  }
  return normalizePath(rawPathname);
}

export function withBasePath(appPath: string): string {
  if (isExternalHref(appPath)) return appPath;
  const [pathPart, hashPart] = appPath.split('#');
  const normalized = normalizePath(pathPart || '/');
  const prefixed = !BASE_PATH
    ? normalized
    : normalized === '/'
      ? `${BASE_PATH}/`
      : `${BASE_PATH}${normalized}`;
  return hashPart ? `${prefixed}#${hashPart}` : prefixed;
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? stripBasePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(stripBasePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (to: string) => {
      if (typeof window === 'undefined') return;
      if (isExternalHref(to)) {
        window.location.href = to;
        return;
      }

      const [pathPart, hashPart] = to.split('#');
      const targetPath = normalizePath(pathPart || pathname);
      const browserUrl = withBasePath(hashPart ? `${targetPath}#${hashPart}` : targetPath);

      if (targetPath !== pathname) {
        window.history.pushState({}, '', browserUrl);
        setPathname(targetPath);
      } else if (hashPart) {
        window.history.replaceState({}, '', browserUrl);
      }

      if (hashPart) {
        requestAnimationFrame(() => {
          const el = document.getElementById(hashPart);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [pathname]
  );

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export const Link: React.FC<LinkProps> = ({ to, onClick, children, ...rest }) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      rest.target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={withBasePath(to)} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
