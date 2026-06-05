import type { Locale } from 'antdv-next/dist/locale/index';

import type { App } from 'vue';

import { ref } from 'vue';

import antdDefaultLocale from 'antdv-next/dist/locale/zh_CN';

import authentication from './langs/zh-CN/authentication.json';
import common from './langs/zh-CN/common.json';
import demos from './langs/zh-CN/demos.json';
import examples from './langs/zh-CN/examples.json';
import page from './langs/zh-CN/page.json';
import profile from './langs/zh-CN/profile.json';
import system from './langs/zh-CN/system.json';
import ui from './langs/zh-CN/ui.json';

const antdLocale = ref<Locale>(antdDefaultLocale);

const messages = { authentication, common, demos, examples, page, profile, system, ui } as const;

function getByPath(obj: Record<string, any>, path: string) {
  return path.split('.').reduce<any>((acc, key) => acc?.[key], obj);
}

function interpolate(template: string, args?: any) {
  if (Array.isArray(args)) {
    return template.replace(/\{(\d+)\}/g, (_, index) => `${args[Number(index)] ?? ''}`);
  }
  if (args && typeof args === 'object') {
    return template.replace(/\{([^}]+)\}/g, (_, key) => `${args[key] ?? ''}`);
  }
  return template;
}

function $t(key: string, args?: any) {
  const value = getByPath(messages as Record<string, any>, key);
  if (typeof value !== 'string') return key;
  return interpolate(value, args);
}

function $te(key: string) {
  return typeof getByPath(messages as Record<string, any>, key) === 'string';
}

async function setupI18n(_app: App) {
  return;
}

export { $t, $te, antdLocale, setupI18n };
