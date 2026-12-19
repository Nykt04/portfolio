import type { ErrorCode, ErrorDescriptor } from '../types/portfolio';

export const ERROR_CATALOG: Record<ErrorCode, ErrorDescriptor> = {
  '404': {
    code: '404',
    badge: 'ERR // 404 · NOT FOUND',
    statusText: 'HTTP 404 · Not Found',
    title: 'Page not found.',
    summary: 'That link or project route does not exist in this portfolio.',
    detail: 'Check the URL for typos, pick a section below, or press Alt+K to jump anywhere.',
    hash: '#404',
  },
  '403': {
    code: '403',
    badge: 'ERR // 403 · RESTRICTED ACCESS',
    statusText: 'HTTP 403 · Private Resource',
    title: 'Private school project.',
    summary: 'This repo is limited to Gordon College CCS accounts.',
    detail:
      'Check8’s source code and live endpoints stay private to protect student records. You can still read the case study below.',
    hash: '#403',
  },
  '500': {
    code: '500',
    badge: 'ERR // 500 · APPLICATION ERROR',
    statusText: 'HTTP 500 · Runtime Error',
    title: 'Something went wrong.',
    summary: 'A rendering error interrupted this page.',
    detail: 'Reset the view below to return home. Your theme setting stays saved.',
    hash: '#500',
  },
  '503': {
    code: '503',
    badge: 'ERR // 503 · SERVICE UNAVAILABLE',
    statusText: 'HTTP 503 · Service Unavailable',
    title: 'Service unavailable.',
    summary: 'A network request or external service failed to respond.',
    detail: 'Portfolio sections, case studies, and cached GitHub stats still work offline.',
    hash: '#503',
  },
};

export const ERROR_JUMP_ITEMS = Object.values(ERROR_CATALOG);
