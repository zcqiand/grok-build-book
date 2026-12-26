# Grok Build from Basics to Project Practice - Code Listings

English | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Deutsch](README.de.md) | [Español](README.es.md)

## About This Book

Grok Build is the AI coding agent formerly known as Cursor: in June 2026 xAI acquired Anysphere (reported by Reuters), and on August 11, 2026 Cursor officially renamed itself to Grok Build (announcement on grok.com). Its capability surface—the Agents Window desktop app and the grok CLI as two form factors, Plan Mode and five Agent modes, six kinds of customizations (Rules/Skills/Plugins/Hooks/MCP/Subagents), multi-agent orchestration, and headless CI—was folded as a whole into the xAI model stack (the grok-code-fast-1 coding model + the Grok 4 family). The book describes features and pricing under a "current snapshot + official-source verification" policy (the baseline of this repository is a snapshot as of December 2026); tools in the rebrand period are drifting, so the book also teaches readers how to verify official sources themselves.

The book is for developers with programming basics who want to systematically master AI coding agents: existing Cursor users (who need a migration path and a map of the new capabilities after the rebrand), engineers who have used tools such as Copilot or Claude Code and want to go deep on one of them, and tech leads who want to bring Grok Build into their team's workflow. It does not teach programming from scratch and assumes readers are familiar with the command line and basic Git operations.

The book has 5 volumes and 32 chapters, hosted by two real production-grade business repositories (a multi-tenant SaaS identity platform and a construction-engineering laboratory management system, both Next.js projects pinned to frozen tags and runnable). It moves from Volume 1 (concepts and selection), Volume 2 (core workflows), and Volume 3 (customization and extension) to Volume 4 (multi-agent orchestration and engineering), and closes in Volume 5 with four hands-on projects: full-chain feature delivery on the saas repo, legacy refactoring on the lab repo, tests and bug fixes across both repos, and migrating a Cursor project. After the rebrand, book supply under the new brand name is zero (measured across multiple channels during topic selection in December 2026), and the existing Cursor book line is entirely off-brand because of the rename—this book fills that window with a systematic tutorial readers can run all the way through, and Chapter 30's migration checklist carries existing users' configurations, rules, and team habits across.

## What Makes This Book Different

- **Real projects throughout**: Every chapter has a concrete deliverable, with capabilities landing in runnable projects in the two case repositories or the companion repository—Chapter 14 delivers a reusable set of rules files, Chapter 24 delivers a CI pipeline configuration with real run records, and Chapter 30 delivers a migration checklist. "It runs when you follow the book" is the book's sole acceptance criterion.
- **Depth on a single tool**: No roundup of side-by-side tool comparisons; one Grok Build is followed from beginner level all the way to multi-agent engineering and real project delivery. Comparisons with Cursor/Claude Code serve only as a decision map (Chapter 5), not as the book's backbone.
- **Rebrand lineage told honestly**: Every confirmed date on the acquisition and rename timeline is given with its source (the June 2026 acquisition per Reuters, the August 11, 2026 rename per the official announcement); Grok Build's shared lineage with Cursor and its differences from Claude Code are explained in Chapters 1 and 5.
- **Samples for all six customization types**: Rules/Skills/Plugins/Hooks/MCP/Subagents are each realized as runnable configuration samples hosted in the case repositories, paired with line-by-line Find Issues review to close the quality loop.
- **Migration track**: Chapter 30 uses the two case repositories for a complete Cursor→Grok Build migration walkthrough and delivers a three-part comparison checklist for configuration, rules, and habits; before this, no comparable migration guide existed after the rebrand.
- **Time-drift hedging**: Volatile information such as pricing, model names, and feature boundaries is always written under a "current snapshot + official-source verification" policy with the snapshot date marked; Chapter 32 turns snapshot archiving, official-source verification, and version adaptation into an executable knowledge-update mechanism.

## Case Repositories

The book's main companion repository collects the code excerpts for each chapter and the chapter-level hands-on projects (the lab/chNN directories, each independently runnable); the complete business projects live in the two case repositories, referenced in the book by frozen tags, so they are reproducible and forkable.

| Repository | Description |
| :--------- | :------------- |
| zcqiand/grok-build-book | Companion repository for this book: chapter code excerpts archived by chapter, lab/chNN chapter-level hands-on projects and samples of the six customization types, with errata |
| zcqiand/saas-identity-platform-nextjs | Multi-tenant SaaS identity platform (Next.js): Agent modes debut in Volume 2, host of the Volume 3 rules file set, and the full-chain delivery project for Volume 5 Project 1 (the book references tag v0.7.80-20261215) |
| zcqiand/lab-management-system-nextjs | Construction-engineering laboratory management system (Next.js): Worktrees debut in Volume 2, the target of the Volume 4 live headless CI runs, and the legacy-refactoring project for Volume 5 Project 2 (the book references tag v0.3.100-20261215) |

## About the Code Listings

All code listings in the book are collected in this directory, corresponding to the "代码清单 N-M" (Listing N-M) heading blocks in the manuscript.

### Environment

```bash
The two case repositories share the same core stack (versions verified from package.json in each repository's frozen tag; npm semantic ranges are the values declared in the repository, and the actual locked versions follow the lockfile committed at the tag):

| Component | Version (identical in both repositories) |
|------|------|
| Next.js | ^15.1.0 |
| React / React DOM | ^19.0.0 |
| TypeScript | ^5.7.0 |
| Drizzle ORM / Kit | ^0.36.4 / ^0.28.1 |
| ESLint / Prettier | ^9.16+ / ^3.4.0 |

- **Version differences between the two repositories**: Vitest major versions differ (saas repo ^2.1.0, lab repo ^4.0.0), and Tailwind CSS (^4.3.3 vs ^4.0.0) and orval (^7.5.0 vs ^7.21.0) also differ—for examples involving test commands, style configuration, and the generation chain, the actual values in the host repository's tag take precedence, and the main text notes each host repository separately.
- **Grok Build itself**: The two form factors are the Agents Window desktop app and the grok CLI, with the grok-code-fast-1 and Grok 4 family models (as of the December 2026 snapshot); the tool is in rapid post-rebrand iteration, so version numbers and feature surface follow the official documentation snapshot at the time of writing—the book does not invent specific version numbers and gives readers a method for checking for themselves.
- **Clone and run**: After cloning a case repository, check out the frozen tag referenced in the book, then start it with the standard workflow:

git clone https://github.com/zcqiand/saas-identity-platform-nextjs
cd saas-identity-platform-nextjs
git checkout v0.7.80-20261215
npm install
npm run dev        # saas repo: next dev -p 5101
npm run test       # vitest run; in the lab repo, dev/start ports are 5201
```

### Directory Structure

```
src/
├── 代码清单2-* … 代码清单32-*   # Chapters 2-32, 109 listing files in total (named "代码清单N-M_ 描述.扩展名", i.e. ListingN-M_ description.ext)
└── extracted_code_manifest.json   # Index of all listings (title/lang/chapter_file/line/extracted_file/source)
```


## Resources

- Book companion repository: https://github.com/zcqiand/grok-build-book
- Case repositories: https://github.com/zcqiand/saas-identity-platform-nextjs , https://github.com/zcqiand/lab-management-system-nextjs
- Errata and issue reports: https://github.com/zcqiand/grok-build-book/issues
- Email: 1282301776@qq.com