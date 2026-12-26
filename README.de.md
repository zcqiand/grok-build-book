# Grok Build von den Grundlagen zur Projektpraxis - Codelistings

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | Deutsch | [Español](README.es.md)

## Über dieses Buch

Grok Build ist der KI-Coding-Agent, der früher Cursor hieß: Im Juni 2026 übernahm xAI Anysphere (Bericht von Reuters), und am 11. August 2026 benannte sich Cursor offiziell in Grok Build um (Ankündigung auf grok.com). Die gesamte Funktionsfläche – Agents Window als Desktop-App und grok CLI als zwei Formen, Plan Mode und fünf Agent-Modi, sechs Arten von Anpassungsbausteinen (Rules/Skills/Plugins/Hooks/MCP/Subagents), Multi-Agent-Betrieb und Headless-CI – wurde vollständig in den xAI-Modell-Stack eingegliedert (das Coding-Modell grok-code-fast-1 + die Grok-4-Familie). Das Buch beschreibt Funktionen und Preise durchgängig nach dem Prinzip "aktueller Schnappschuss + Abgleich mit offiziellen Quellen" (die Baseline dieses Repositorys ist ein Schnappschuss vom Dezember 2026); die Werkzeuge befinden sich während des Markenwechsels im raschen Wandel, deshalb vermittelt das Buch zugleich, wie Leser die offiziellen Quellen selbst prüfen.

Das Buch richtet sich an Entwickler mit Programmiergrundlagen, die KI-Coding-Agenten systematisch beherrschen wollen: bestehende Cursor-Nutzer (die nach dem Markenwechsel einen Migrationspfad und eine Landkarte der neuen Funktionen brauchen), Ingenieure, die Tools wie Copilot oder Claude Code genutzt haben und sich in eines davon vertiefen wollen, sowie Tech-Leads, die Grok Build in die Workflows ihres Teams einführen möchten. Programmieren von Grund auf wird nicht vermittelt; grundlegende Kenntnisse der Kommandozeile und von Git werden vorausgesetzt.

Das Buch umfasst 5 Bände mit 32 Kapiteln und stützt sich als Fallbeispiele auf zwei echte produktionsnahe Geschäfts-Repositorys (eine mandantenfähige SaaS-Identitätsplattform und ein Laborverwaltungssystem für das Bauingenieurwesen, beide als Next.js-Projekte mit eingefrorenen Tags und lauffähig). Es führt von Band 1 (Verständnis und Auswahl) über Band 2 (zentrale Workflows) und Band 3 (Anpassung und Erweiterung) zu Band 4 (Multi-Agent-Betrieb und Engineering) und schließt in Band 5 mit vier Praxisprojekten ab: vollständige Funktionslieferung im saas-Repository, Refactoring von Bestandscode im lab-Repository, Tests und Fehlerbehebung über beide Repositorys sowie die Migration eines Cursor-Projekts. Nach dem Markenwechsel gibt es unter dem neuen Markennamen kein Bücherangebot (Mehrkanal-Erhebung während der Themenauswahl im Dezember 2026), und die bestehende Cursor-Buchreihe ist durch die Umbenennung insgesamt falsch etikettiert – das Buch füllt dieses Zeitfenster mit einem systematischen Lehrgang, den man bis zum Ende mitlaufen kann, und übergibt mit der Migrationscheckliste in Kapitel 30 Konfigurationen, Regeln und Teamgewohnheiten bestehender Nutzer.

## Merkmale dieses Buchs

- **Von echten Projekten getrieben**: Jedes Kapitel hat ein konkretes Ergebnis, und die Fähigkeiten landen in lauffähigen Projekten in den beiden Fall-Repositorys oder im Begleit-Repository – Kapitel 14 liefert einen wiederverwendbaren Satz von Rules-Dateien, Kapitel 24 eine CI-Pipeline-Konfiguration mit realen Laufergebnissen und Kapitel 30 eine Migrationscheckliste. "Läuft, wenn man dem Buch folgt" ist das einzige Abnahmekriterium des Buches.
- **Vertiefung in ein einziges Werkzeug**: keine vergleichende Übersicht vieler Tools, sondern ein Grok Build von den Grundlagen bis zum Multi-Agent-Engineering und zur Auslieferung echter Projekte; der Vergleich mit Cursor/Claude Code dient nur als Entscheidungskarte (Kapitel 5) und nicht als Gerüst des Buches.
- **Herkunft des Markenwechsels wahrheitsgemäß dargestellt**: Alle belegten Zeitpunkte von Übernahme und Umbenennung werden mit Quelle genannt (Übernahme im Juni 2026 laut Reuters, Umbenennung am 11. August 2026 laut offizieller Ankündigung); die gemeinsame Herkunft von Grok Build und Cursor sowie die Unterschiede zu Claude Code werden in Kapitel 1 und 5 geklärt.
- **Beispiele für jede der sechs Anpassungsarten**: Rules/Skills/Plugins/Hooks/MCP/Subagents werden einzeln als lauffähige Konfigurationsbeispiele im Umfeld der Fall-Repositorys umgesetzt und durch zeilenweise Find-Issues-Prüfung zu einem Qualitätskreislauf ergänzt.
- **Migrationsstrecke**: Kapitel 30 führt mit den beiden Fall-Repositorys eine vollständige Migration von Cursor→Grok Build durch und liefert eine dreiteilige Vergleichscheckliste zu Konfiguration, Regeln und Gewohnheiten; nach dem Markenwechsel gab es für solche Migrationsleitfäden zuvor kein vergleichbares Angebot.
- **Absicherung gegen Veraltung**: Schwankende Informationen wie Preise, Modellnamen und Funktionsgrenzen werden stets nach dem Prinzip "aktueller Schnappschuss + Abgleich mit offiziellen Quellen" verfasst und mit dem Datum des Schnappschusses versehen; Kapitel 32 fasst Schnappschuss-Archivierung, Abgleich mit offiziellen Quellen und Versionsanpassung zu einem ausführbaren Mechanismus zur Wissensaktualisierung zusammen.

## Fall-Repositories

Das Haupt-Begleit-Repository des Buches sammelt die Codeauszüge der einzelnen Kapitel und die praktischen Kapitelprojekte (die Verzeichnisse lab/chNN, jedes eigenständig lauffähig); die vollständigen Geschäftsprojekte liegen in den beiden Fall-Repositorys, im Buch über eingefrorene Tags referenziert, reproduzierbar und forkbar.

| Repository | Beschreibung |
| :--------- | :------------- |
| zcqiand/grok-build-book | Begleit-Repository dieses Buches: Codeauszüge der Kapitel nach Kapiteln archiviert, praktische Kapitelprojekte in lab/chNN sowie Beispiele der sechs Anpassungsarten, mit Errata |
| zcqiand/saas-identity-platform-nextjs | Mandantenfähige SaaS-Identitätsplattform (Next.js): Agent-Modi treten erstmals in Band 2 auf, Host des Rules-Dateisatzes in Band 3, vollständige Funktionslieferung als Praxisprojekt 1 in Band 5 (im Buch mit Tag v0.7.80-20261215 referenziert) |
| zcqiand/lab-management-system-nextjs | Laborverwaltungssystem für das Bauingenieurwesen (Next.js): Worktrees treten erstmals in Band 2 auf, Zielobjekt der echten Headless-CI-Läufe in Band 4, Refactoring von Bestandscode als Praxisprojekt 2 in Band 5 (im Buch mit Tag v0.3.100-20261215 referenziert) |

## Zu den Codelistings

Alle Codelistings des Buchs sind in diesem Verzeichnis gesammelt und entsprechen den Überschriftenblöcken "代码清单 N-M" (Listing N-M) im Manuskript.

### Laufzeitumgebung

```bash
Die beiden Fall-Repositorys teilen denselben Kern-Stack (Versionen praktisch geprüft aus der package.json der eingefrorenen Tags beider Repositorys; die npm-Semantikbereiche sind die im Repository deklarierten Werte, maßgeblich sind die im Lockfile beim Tag-Commit festgeschriebenen Versionen):

| Komponente | Version (in beiden Repositorys gleich) |
|------|------|
| Next.js | ^15.1.0 |
| React / React DOM | ^19.0.0 |
| TypeScript | ^5.7.0 |
| Drizzle ORM / Kit | ^0.36.4 / ^0.28.1 |
| ESLint / Prettier | ^9.16+ / ^3.4.0 |

- **Versionsunterschiede zwischen den beiden Repositorys**: Die Vitest-Hauptversionen unterscheiden sich (saas-Repository ^2.1.0, lab-Repository ^4.0.0), ebenso Tailwind CSS (^4.3.3 vs ^4.0.0) und orval (^7.5.0 vs ^7.21.0) – bei Beispielen zu Testbefehlen, Stil-Konfiguration und Generierungskette gelten die tatsächlichen Werte im Tag des jeweiligen Host-Repositorys, und der Haupttext nennt das jeweilige Host-Repository gesondert.
- **Grok Build selbst**: Die beiden Formen sind die Desktop-App Agents Window und die grok CLI, die Modelle sind grok-code-fast-1 und die Grok-4-Familie (Stand: Schnappschuss Dezember 2026); das Werkzeug befindet sich nach dem Markenwechsel in rascher Iteration, daher richten sich Versionsnummern und Funktionsumfang nach dem Schnappschuss der offiziellen Dokumentation zur Schreibzeit; das Buch erfindet keine konkreten Versionsnummern und nennt den Lesern eine Methode zur Selbstprüfung.
- **Klonen und ausführen**: Nach dem Klonen eines Fall-Repositorys den im Buch referenzierten eingefrorenen Tag auschecken und dann nach dem Standardablauf starten:

git clone https://github.com/zcqiand/saas-identity-platform-nextjs
cd saas-identity-platform-nextjs
git checkout v0.7.80-20261215
npm install
npm run dev        # saas-Repository: next dev -p 5101
npm run test       # vitest run; im lab-Repository liegen die dev/start-Ports bei 5201
```

### Verzeichnisstruktur

```
src/
├── 代码清单2-* … 代码清单32-*   # Kapitel 2–32, insgesamt 109 Listing-Dateien (Namensschema "代码清单N-M_ 描述.扩展名", d. h. ListingN-M_ Beschreibung.Endung)
└── extracted_code_manifest.json   # Index aller Listings (title/lang/chapter_file/line/extracted_file/source)
```


## Weitere Ressourcen

- Begleit-Repository zum Buch: https://github.com/zcqiand/grok-build-book
- Fall-Repositories: https://github.com/zcqiand/saas-identity-platform-nextjs , https://github.com/zcqiand/lab-management-system-nextjs
- Errata und Fehlermeldungen: https://github.com/zcqiand/grok-build-book/issues
- E-Mail: 1282301776@qq.com