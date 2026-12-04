#!/usr/bin/env node
/**
 * Rewrites the block between <!-- shipping:start --> and <!-- shipping:end -->
 * in README.md using live data from the npm registry and the GitHub API.
 *
 * No dependencies. Node 18+ (global fetch).
 * Run locally with:  node scripts/update-shipping.mjs
 */

import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const README = fileURLToPath(new URL('../README.md', import.meta.url));
const START = '<!-- shipping:start -->';
const END = '<!-- shipping:end -->';

/** Add a project here and it shows up in the table. That's the whole config. */
const PROJECTS = [
    {
        title: 'session-steward',
        repo: 'mallikcheripally/session-steward',
        npm: 'session-steward',
        site: 'https://mallikcheripally.com/open-source/session-steward',
        blurb:
            'See all your Claude Code and Codex sessions in one place, clean up old ones safely, or continue a session in the other tool. ' +
            'Runs in the browser, the terminal or over MCP.',
    },
    {
        title: 'colore-js',
        repo: 'mallikcheripally/colore-js',
        npm: 'colore-js',
        site: 'https://mallikcheripally.com/open-source/colore-js',
        blurb:
            'A TypeScript color library with no dependencies. Mix colors in OKLCH, build palettes and themes, ' +
            'and check and fix text contrast (WCAG 2 and APCA).',
    },
];

const headers = {
    'user-agent': 'mallikcheripally-profile-readme',
    ...(process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

async function json(url) {
    try {
        const res = await fetch(url, { headers });
        if (!res.ok) return null;
        return await res.json();
    } catch {
        return null;
    }
}

const compact = (n) =>
    n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`;

async function signals(project) {
    const bits = [];

    if (project.npm) {
        const [meta, dl] = await Promise.all([
            json(`https://registry.npmjs.org/${project.npm}/latest`),
            json(`https://api.npmjs.org/downloads/point/last-month/${project.npm}`),
        ]);
        // small download counts read worse than none
        if (dl?.downloads >= 1000) bits.push(`${compact(dl.downloads)} downloads a month`);
    }

    if (project.repo) {
        const repo = await json(`https://api.github.com/repos/${project.repo}`);
        // a small star count reads worse than none
        if (repo?.stargazers_count >= 10) bits.push(`★ ${compact(repo.stargazers_count)}`);
    }

    return bits.length ? bits.join(' · ') : project.fallback ?? '';
}

const rows = await Promise.all(
    PROJECTS.map(async (p) => {
        const extra = await signals(p);
        const more = p.site ? ` [More](${p.site})` : '';
        return `- [${p.title}](https://github.com/${p.repo})${extra ? ` (${extra})` : ''}<br>\n  ${p.blurb}${more}`;
    }),
);

const table = rows.join('\n');

const readme = await readFile(README, 'utf8');
const before = readme.indexOf(START);
const after = readme.indexOf(END);

if (before === -1 || after === -1) {
    console.error(`Could not find ${START} / ${END} markers in README.md`);
    process.exit(1);
}

const next = readme.slice(0, before + START.length) + '\n' + table + '\n' + readme.slice(after);

if (next === readme) {
    console.log('No change.');
} else {
    await writeFile(README, next);
    console.log('README.md updated.');
}
