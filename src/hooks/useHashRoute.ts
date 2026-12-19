import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import { ERROR_CATALOG } from '../data/errors';
import { defaultFeaturedId, portfolio as p, projects } from '../data/portfolio';
import type { ErrorCode } from '../types/portfolio';
import {
  getProjectPathById,
  getRouteViewKey,
  isViewChange,
  resolveProjectSlugFromPath,
  resolveRouteError,
} from '../utils/routeError';

const SITE_ORIGIN = 'https://www.reguindingiankarlo.dev';
const DEFAULT_DESCRIPTION =
  'Gian Karlo C. Reguindin · 3rd Year BSCS student and aspiring web developer building thoughtful, user-friendly digital experiences.';

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute('content', content);
}

function setCanonicalHref(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

function setRobotsNoindex(noindex: boolean) {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (noindex) {
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.appendChild(meta);
    }
    meta.content = 'noindex';
  } else if (meta) {
    meta.remove();
  }
}

function resolveInitialCaseStudy(): { isCaseStudy: boolean; caseStudyId: string } {
  if (typeof window === 'undefined') {
    return { isCaseStudy: false, caseStudyId: defaultFeaturedId };
  }
  const pathProjectId = resolveProjectSlugFromPath(window.location.pathname);
  if (pathProjectId) {
    return { isCaseStudy: true, caseStudyId: pathProjectId };
  }
  const hash = window.location.hash;
  if (hash.startsWith('#case-study')) {
    const match = hash.match(/[?&]p=([^&]+)/);
    return { isCaseStudy: true, caseStudyId: match ? match[1] : defaultFeaturedId };
  }
  return { isCaseStudy: false, caseStudyId: defaultFeaturedId };
}

export function useHashRoute(
  mainRef: RefObject<HTMLElement | null>,
  onRouteTransition?: (nextIsCaseStudy: boolean) => void,
) {
  const initial = resolveInitialCaseStudy();

  const [routeError, setRouteError] = useState<ErrorCode | null>(() =>
    typeof window !== 'undefined'
      ? resolveRouteError(window.location.pathname, window.location.hash)
      : null,
  );
  const [isCaseStudy, setIsCaseStudy] = useState(initial.isCaseStudy);
  const [caseStudyId, setCaseStudyId] = useState(initial.caseStudyId);

  const priorViewKey = useRef(getRouteViewKey(routeError, isCaseStudy));
  const onRouteTransitionRef = useRef(onRouteTransition);
  onRouteTransitionRef.current = onRouteTransition;

  // Normalize legacy #case-study?p=<id> URLs to clean /projects/<slug> paths on initial load
  useEffect(() => {
    const hash = window.location.hash;
    if (!routeError && hash.startsWith('#case-study') && !hash.startsWith('#case-study-')) {
      const targetPath = getProjectPathById(caseStudyId);
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.replaceState(null, '', targetPath);
      }
    }
  }, [routeError, caseStudyId]);

  const syncRoute = useCallback(() => {
    const pathname = window.location.pathname;
    const hash = window.location.hash;
    if (hash === '#main') return;

    const nextErr = resolveRouteError(pathname, hash);
    const pathProjectId = resolveProjectSlugFromPath(pathname);

    if (!nextErr && !pathProjectId && pathname !== '/' && pathname !== '/index.html') {
      window.history.replaceState(null, '', `/${hash}`);
    }

    const hashIsCase = !nextErr && hash.startsWith('#case-study');
    const nextIsCase = !nextErr && (Boolean(pathProjectId) || hashIsCase);

    let resolvedId = caseStudyId;
    if (pathProjectId) {
      resolvedId = pathProjectId;
    } else if (hashIsCase && !hash.startsWith('#case-study-')) {
      const pidMatch = hash.match(/[?&]p=([^&]+)/);
      resolvedId = pidMatch ? pidMatch[1] : defaultFeaturedId;
      const cleanPath = getProjectPathById(resolvedId);
      window.history.replaceState(null, '', cleanPath);
    }

    const viewChanged = isViewChange(priorViewKey.current, nextErr, nextIsCase);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyState = () => {
      setRouteError(nextErr);
      setIsCaseStudy(nextIsCase);
      if (nextIsCase) setCaseStudyId(resolvedId);
      onRouteTransitionRef.current?.(nextIsCase);
    };

    const targetId = hash.split('?')[0].slice(1);

    if (viewChanged && document.startViewTransition && !reduceMotion) {
      document.startViewTransition(() => {
        flushSync(applyState);
        priorViewKey.current = getRouteViewKey(nextErr, nextIsCase);
        const target = !nextErr && targetId ? document.getElementById(targetId) : null;
        if (target) target.scrollIntoView({ behavior: 'instant' });
        else window.scrollTo({ top: 0, behavior: 'instant' });
        mainRef.current?.focus({ preventScroll: true });
      });
    } else {
      applyState();
      const target = !nextErr && targetId ? document.getElementById(targetId) : null;
      if (target) {
        target.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth' });
      } else if (viewChanged || pathProjectId) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    }
  }, [caseStudyId, mainRef]);

  // Sync hash/path navigation and intercept same-origin SPA clicks (/projects/* and /#section)
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href]');
      if (!anchor || anchor.target || anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return;
      if (rawHref === '#main') return;

      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin) return;

      const isHashOnly = rawHref.startsWith('#');
      const isProjectRoute = !isHashOnly && Boolean(resolveProjectSlugFromPath(url.pathname));
      const isHomeAnchorFromSubroute =
        isHashOnly &&
        !rawHref.startsWith('#case-study-') &&
        window.location.pathname !== '/' &&
        window.location.pathname !== '/index.html';
      const isRootAnchor = rawHref.startsWith('/#') || rawHref === '/';

      if (!isProjectRoute && !isHomeAnchorFromSubroute && !isRootAnchor) return;

      e.preventDefault();
      const nextUrl = isProjectRoute
        ? `${url.pathname}${url.hash}`
        : isHomeAnchorFromSubroute
          ? `/${rawHref}`
          : `${url.pathname}${url.hash}`;

      if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
      }
      syncRoute();
    };

    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    document.addEventListener('click', onDocClick);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
      document.removeEventListener('click', onDocClick);
    };
  }, [syncRoute]);

  // Update head metadata (title, description, canonical, OG, noindex) and focus <main> on view switches
  useEffect(() => {
    const currentProj = projects.find((item) => item.id === caseStudyId) || projects[0];
    const pageTitle = routeError
      ? `${routeError} · ${ERROR_CATALOG[routeError].statusText} | ${p.shortName}`
      : isCaseStudy
        ? `${currentProj.name} · Case Study | ${p.name}`
        : `${p.name} · ${p.title}`;

    const pageDescription = routeError
      ? ERROR_CATALOG[routeError].summary
      : isCaseStudy
        ? `${currentProj.name} (${currentProj.category}) case study by ${p.name}: ${currentProj.description}`
        : DEFAULT_DESCRIPTION;

    const canonicalUrl = isCaseStudy
      ? `${SITE_ORIGIN}${currentProj.caseStudy}`
      : `${SITE_ORIGIN}/`;

    document.title = pageTitle;
    setMetaContent('meta[name="description"]', pageDescription);
    setMetaContent('meta[property="og:title"]', pageTitle);
    setMetaContent('meta[property="og:description"]', pageDescription);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[name="twitter:title"]', pageTitle);
    setMetaContent('meta[name="twitter:description"]', pageDescription);
    setCanonicalHref(canonicalUrl);
    setRobotsNoindex(Boolean(routeError));

    const currentViewKey = getRouteViewKey(routeError, isCaseStudy);
    if (priorViewKey.current !== currentViewKey) {
      priorViewKey.current = currentViewKey;
      requestAnimationFrame(() => {
        const cleanId = window.location.hash.split('?')[0].slice(1);
        const target = !routeError && cleanId ? document.getElementById(cleanId) : null;
        if (target) target.scrollIntoView({ behavior: 'instant' });
        else window.scrollTo({ top: 0, behavior: 'instant' });
        mainRef.current?.focus({ preventScroll: true });
      });
    }
  }, [isCaseStudy, caseStudyId, routeError, mainRef]);

  return {
    routeError,
    setRouteError,
    isCaseStudy,
    setIsCaseStudy,
    caseStudyId,
    setCaseStudyId,
  };
}
