import React, { useState } from 'react';
import { Github, CheckCircle2, FileCode, Layers, Server, ExternalLink, Copy, Check, Sparkles, Terminal } from 'lucide-react';

interface GithubPagesInfoProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GithubPagesInfo: React.FC<GithubPagesInfoProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const githubActionYaml = `name: Deploy to GitHub Pages

on:
  push:
    branches: [ main, master ]

permissions:
  contents: write

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Build Application
        run: npm run build

      - name: Deploy to GitHub Pages
        uses: JamesIves/github-pages-deploy-action@v4
        with:
          folder: dist
          branch: gh-pages
`;

  const copyYaml = () => {
    navigator.clipboard.writeText(githubActionYaml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-100 rounded-[32px] max-w-3xl w-full p-8 shadow-xl relative text-slate-800 space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-xs">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                <span>github test</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100">
                  GitHub Pages & Google Jules Ready
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5 font-medium">
                Technical compatibility verification & deployment documentation
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Verification Checklist for Google Jules AI & Developer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
            <div className="flex items-center gap-2 text-blue-600 font-bold text-xs">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>React 19 & Tailwind v4</span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Modern frontend stack with Vite bundler and componentized architecture.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
            <div className="flex items-center gap-2 text-blue-600 font-bold text-xs">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>Firebase Persistence</span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Firestore DB + Auth with client-side initialization & local offline fallback.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
            <div className="flex items-center gap-2 text-blue-600 font-bold text-xs">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>GitHub Pages Base Path</span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Configured with relative asset paths (<code className="text-blue-600 font-bold">base: './'</code>) in Vite.
            </p>
          </div>
        </div>

        {/* Technical Architecture Overview for Google Jules AI analysis */}
        <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-5 space-y-3">
          <h4 className="text-sm font-bold text-blue-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Google Jules AI Code Analysis</span>
          </h4>
          <p className="text-xs text-blue-800 leading-relaxed font-medium">
            This repository is structured cleanly so that Google Jules or any automated code analysis tool can easily index, trace, and evaluate the application structure:
          </p>
          <ul className="text-xs text-blue-700 space-y-1.5 list-disc pl-5 font-medium">
            <li><strong className="text-blue-900 font-bold">/src/App.tsx</strong>: Central application state controller and modular view layout.</li>
            <li><strong className="text-blue-900 font-bold">/src/firebase.ts</strong>: Firebase Firestore integration with resilience wrappers for real-time tracking.</li>
            <li><strong className="text-blue-900 font-bold">/src/types.ts</strong>: Standard TypeScript definitions for log entries, settings, and units.</li>
            <li><strong className="text-blue-900 font-bold">.github/workflows/deploy.yml</strong>: Pre-configured CI/CD workflow for GitHub Pages auto-build.</li>
          </ul>
        </div>

        {/* GitHub Actions Workflow Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-blue-600" />
              <span>GitHub Actions Deployment Workflow (.github/workflows/deploy.yml)</span>
            </h4>
            <button
              onClick={copyYaml}
              className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 font-bold px-3 py-1.5 rounded-xl bg-slate-100 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Workflow'}</span>
            </button>
          </div>

          <pre className="bg-slate-900 border border-slate-800 p-4 rounded-2xl text-[11px] font-mono text-slate-200 overflow-x-auto max-h-48 scrollbar-thin">
            {githubActionYaml}
          </pre>
        </div>

        {/* Steps to deploy on GitHub */}
        <div className="border-t border-slate-100 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 font-medium">
          <div>
            <span className="font-bold text-slate-800">Ready to Publish: </span>
            Export repo to GitHub via top-right AI Studio settings menu or git push.
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 font-bold text-white transition-colors text-xs w-full sm:w-auto shadow-xs"
          >
            Got it, return to app
          </button>
        </div>
      </div>
    </div>
  );
};
