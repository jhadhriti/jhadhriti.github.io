import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __dirname = dirname(fileURLToPath(import.meta.url));
const contentPath = resolve(__dirname, '../src/content/siteContent.ts');
const source = readFileSync(contentPath, 'utf8');

const transpiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
});

const moduleUrl = `data:text/javascript;base64,${Buffer.from(transpiled.outputText).toString('base64')}`;
const { siteContent } = await import(moduleUrl);

const todoFields = [];

function walk(value, path) {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed.startsWith('TODO:') || trimmed === 'TODO') {
      todoFields.push({ path, value: trimmed });
    }
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      const label =
        item && typeof item === 'object' && typeof item.id === 'string'
          ? `${path}[${item.id}]`
          : `${path}[${index}]`;
      walk(item, label);
    });
    return;
  }

  if (value && typeof value === 'object') {
    for (const [key, entry] of Object.entries(value)) {
      if (key === 'verifyBeforePublish' || key === 'ui') {
        continue;
      }
      walk(entry, path ? `${path}.${key}` : key);
    }
  }
}

walk(siteContent, '');

console.log('=== Content Check (src/content/siteContent.ts) ===\n');

if (todoFields.length === 0) {
  console.log('Absent TODO fields: none\n');
} else {
  console.log(`Absent TODO fields (${todoFields.length}):`);
  for (const field of todoFields) {
    console.log(`  - ${field.path}: ${field.value}`);
  }
  console.log('');
}

const checklist = Array.isArray(siteContent.verifyBeforePublish)
  ? siteContent.verifyBeforePublish
  : [];

console.log(`Verify before publish (${checklist.length}):`);
for (const item of checklist) {
  console.log(`  - ${item}`);
}

