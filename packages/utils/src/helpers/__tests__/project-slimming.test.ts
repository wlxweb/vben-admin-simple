import { existsSync, readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

const appNames = [
  'web-antd',
  'web-antdv-next',
  'web-ele',
  'web-naive',
  'web-tdesign',
] as const;

function appUrl(appName: string, path: string) {
  return new URL(`../../../../../apps/${appName}/${path}`, import.meta.url);
}

function readAppFile(appName: string, path: string) {
  return readFileSync(appUrl(appName, path), 'utf8');
}

describe('project slimming', () => {
  it.each(appNames)('keeps only account-password login in %s', (appName) => {
    const loginView = readAppFile(
      appName,
      'src/views/_core/authentication/login.vue',
    );
    const coreRoutes = readAppFile(appName, 'src/router/routes/core.ts');

    expect(loginView).not.toContain('selectAccount');
    expect(loginView).not.toContain('SliderCaptcha');
    expect(loginView).toContain(':show-code-login="false"');
    expect(loginView).toContain(':show-qrcode-login="false"');
    expect(loginView).toContain(':show-third-party-login="false"');
    expect(coreRoutes).not.toContain('CodeLogin');
    expect(coreRoutes).not.toContain('QrCodeLogin');
    expect(coreRoutes).not.toContain('ForgetPassword');
    expect(coreRoutes).not.toContain('Register');
  });

  it.each(appNames)('removes project/demo/example routes in %s', (appName) => {
    const dashboardRoutes = readAppFile(
      appName,
      'src/router/routes/modules/dashboard.ts',
    );

    expect(dashboardRoutes).not.toContain('Workspace');
    expect(dashboardRoutes).not.toContain("'/workspace'");
    expect(existsSync(appUrl(appName, 'src/router/routes/modules/demos.ts'))).toBe(
      false,
    );
    expect(existsSync(appUrl(appName, 'src/router/routes/modules/vben.ts'))).toBe(
      false,
    );
    expect(
      existsSync(appUrl(appName, 'src/router/routes/modules/profile.ts')),
    ).toBe(true);
  });

  it.each(appNames)('removes unused example views in %s', (appName) => {
    expect(
      existsSync(appUrl(appName, 'src/views/dashboard/workspace/index.vue')),
    ).toBe(false);
    expect(existsSync(appUrl(appName, 'src/views/demos'))).toBe(false);
  });
});
