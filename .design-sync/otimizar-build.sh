#!/usr/bin/env bash
# Ajusta a cópia local dos scripts do design-sync (.ds-sync/): modo produção,
# minificado, e a correção do <noscript> no compare.mjs (InputOTP).
# Rodar depois de copiar os scripts de novo e antes do resync.
# Só mexe em .ds-sync/, que fica fora do Git. Usa perl para funcionar no macOS.
set -euo pipefail
cd "$(dirname "$0")/../.ds-sync"
perl -pi -e "s/'process\.env\.NODE_ENV': '\"development\"'/'process.env.NODE_ENV': '\"production\"'/; s/__DEV__: 'true'/__DEV__: 'false'/" \
  lib/bundle.mjs lib/emit.mjs lib/previews.mjs lib/source-storybook.mjs
perl -pi -e "s/^    minify: false,/    minify: true, legalComments: 'none',/" lib/bundle.mjs
MIN="minify: true, legalComments: 'none',"
perl -pi -e "s/(bundle: true, format: 'iife', outfile: join\(out, '_vendor', 'react\.js'\),)(?! minify)/\$1 $MIN/" lib/emit.mjs
perl -pi -e "s/(bundle: true, format: 'iife', globalName: '__dsPreview',)(?! minify)/\$1 $MIN/" lib/previews.mjs
perl -pi -e "s/(bundle: true, format: 'iife', platform: 'browser', target: 'es2020',)(?! minify)/\$1 $MIN/" lib/source-storybook.mjs
perl -pi -e "s/not\(style,script,link,meta,template\)/not(style,script,link,meta,template,noscript)/" storybook/compare.mjs
# O validador media a página antes de o React montar quando a máquina está sem
# memória ("root empty" falso). Espera até 10 s; preview vazia de verdade ainda falha.
grep -q "espera a montagem" package-validate.mjs || perl -pi -e 's{^(\s*)(await page\.goto\(`http://127\.0\.0\.1:\$\{port\}/\$\{rel\}`.*)$}{$1$2\n$1await page.waitForFunction(() => !!document.querySelector("#root, [id^=\\"r\\"]")?.innerHTML?.trim(), null, { timeout: 10_000 }).catch(() => {}); // espera a montagem}' package-validate.mjs
echo "Conferência (4 linhas com production, 4 com minify: true, 1 com noscript, 1 com espera):"
grep -n '"production"' lib/bundle.mjs lib/emit.mjs lib/previews.mjs lib/source-storybook.mjs
grep -n "minify: true" lib/bundle.mjs lib/emit.mjs lib/previews.mjs lib/source-storybook.mjs
grep -n "template,noscript" storybook/compare.mjs
grep -n "espera a montagem" package-validate.mjs
