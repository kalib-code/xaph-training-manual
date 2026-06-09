import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const vaultRoot = '/Users/kael/Obsidian/kalib/Projects/NYD/XAPH';
const docsRoot = path.join(projectRoot, 'docs');

const trainingFiles = [
  ['training-system-overview-and-replication-guide', 'training manuals/01 - Training System Overview And Replication Guide.md'],
  ['pastor-training-manual', 'training manuals/02 - Pastor Training Manual.md'],
  ['local-church-leader-and-coordinator-training-manual', 'training manuals/03 - Local Church Leader And Coordinator Training Manual.md'],
  ['student-missionary-training-manual', 'training manuals/04 - Student Missionary Training Manual.md'],
  ['facilitator-guide-train-the-trainer-manual', 'training manuals/05 - Facilitator Guide - Train The Trainer Manual.md'],
  ['training-assessment-and-completion-packet', 'training manuals/06 - Training Assessment And Completion Packet.md'],
  ['training-scenario-and-role-play-library', 'training manuals/07 - Training Scenario And Role-Play Library.md'],
  ['visual-learning-notes-and-quick-references', 'training manuals/08 - Visual Learning Notes And Quick References.md'],
  ['campus-ministry-starter-kit', 'training manuals/09 - Campus Ministry Starter Kit.md'],
  ['knowing-christ-bible-study-manual', 'training manuals/10 - Knowing Christ Bible Study Manual.md'],
];

const operatingFiles = [
  ['xaph-mission-and-vision', 'docs/00 - XAPH Mission And Vision.md'],
  ['source-outline', '00 - Local Church Campus Ministry - Selective PGCAG Chi Alpha Adoption Outline.md'],
  ['selective-chi-alpha-adoption-matrix', 'docs/01 - Selective Chi Alpha Adoption Matrix.md'],
  ['campus-ministry-guidelines', 'docs/02 - Campus Ministry Guidelines.md'],
  ['local-church-chapter-covenant', 'docs/03 - Local Church Chapter Covenant.md'],
  ['shared-campus-covenant', 'docs/04 - Shared Campus Covenant.md'],
  ['xa-campus-agreement', 'docs/05 - XA Campus Agreement.md'],
  ['campus-branding-and-language-guide', 'docs/06 - Campus Branding And Language Guide.md'],
  ['shared-campus-coordinator-role-description', 'docs/07 - Shared Campus Coordinator Role Description.md'],
  ['data-privacy-and-consent-protocol', 'docs/08 - Data Privacy And Consent Protocol.md'],
  ['campus-spiritual-needs-survey-and-consent-form', 'docs/09 - Campus Spiritual Needs Survey And Consent Form.md'],
  ['shared-campus-registration-packet', 'docs/10 - Shared Campus Registration Packet.md'],
  ['conflict-resolution-and-escalation-protocol', 'docs/11 - Conflict Resolution And Escalation Protocol.md'],
  ['student-missionary-commitment-guide', 'docs/12 - Student Missionary Commitment Guide.md'],
  ['student-referral-and-care-form', 'docs/13 - Student Referral And Care Form.md'],
  ['campus-ministry-30-60-90-starter-guide', 'docs/14 - Campus Ministry 30-60-90 Starter Guide.md'],
  ['modular-campus-ministry-training-framework', 'docs/15 - Modular Campus Ministry Training Framework.md'],
  ['local-church-dgroup-guide', 'docs/16 - Local Church DGroup Guide.md'],
  ['campus-ministry-reporting-dashboard', 'docs/17 - Campus Ministry Reporting Dashboard.md'],
  ['semester-review-dashboard', 'docs/18 - Semester Review Dashboard.md'],
  ['pastor-alignment-form', 'docs/19 - Pastor Alignment Form.md'],
  ['local-church-chapter-launch-form', 'docs/20 - Local Church Chapter Launch Form.md'],
  ['partner-church-referral-map', 'docs/21 - Partner Church Referral Map.md'],
  ['local-church-integration-checklist', 'docs/22 - Local Church Integration Checklist.md'],
  ['gospel-conversation-and-follow-up-pathway', 'docs/23 - Gospel Conversation And Follow-Up Pathway.md'],
  ['approved-evangelism-tools-sheet', 'docs/24 - Approved Evangelism Tools Sheet.md'],
  ['campus-prayer-and-presence-guide', 'docs/25 - Campus Prayer And Presence Guide.md'],
  ['new-believer-follow-up-guide', 'docs/26 - New Believer Follow-Up Guide.md'],
  ['life-seminar-planning-template', 'docs/27 - Life Seminar Planning Template.md'],
  ['local-church-campus-registration-packet', 'docs/28 - Local Church Campus Registration Packet.md'],
];

const allFiles = [
  ...trainingFiles.map(([slug, source], index) => ({
    section: 'training',
    slug,
    source,
    position: index + 1,
  })),
  ...operatingFiles.map(([slug, source], index) => ({
    section: 'operating',
    slug,
    source,
    position: index + 1,
  })),
];

const linkMap = new Map();
for (const file of allFiles) {
  const sourceNoExt = file.source.replace(/\.md$/, '');
  const basenameNoExt = path.basename(sourceNoExt);
  const docPath = `/${file.section}/${file.slug}`;
  linkMap.set(normalizeKey(sourceNoExt), docPath);
  linkMap.set(normalizeKey(basenameNoExt), docPath);
  linkMap.set(normalizeKey(file.source), docPath);
}

resetDocs();
writeStaticPages();

for (const file of allFiles) {
  const sourcePath = path.join(vaultRoot, file.source);
  const outPath = path.join(docsRoot, file.section, `${file.slug}.md`);
  const raw = fs.readFileSync(sourcePath, 'utf8');
  const content = convertMarkdown(raw, file);
  fs.mkdirSync(path.dirname(outPath), {recursive: true});
  fs.writeFileSync(outPath, content);
}

console.log(`Synced ${allFiles.length} XAPH documents into Docusaurus docs.`);

function resetDocs() {
  fs.rmSync(docsRoot, {recursive: true, force: true});
  fs.mkdirSync(path.join(docsRoot, 'training'), {recursive: true});
  fs.mkdirSync(path.join(docsRoot, 'operating'), {recursive: true});
}

function writeStaticPages() {
  fs.writeFileSync(
    path.join(docsRoot, 'intro.md'),
    `---\ntitle: XAPH Training Manual\nsidebar_position: 1\nslug: /\n---\n\n# XAPH Training Manual\n\nXAPH is a local-church-led campus ministry training system for pastors, ministry leaders, coordinators, student missionaries, and facilitators.\n\nThe working principle is simple:\n\n> Local churches lead. Students become Christ's ambassadors.\n\nUse this public manual to train local churches to pray for campuses, share Christ with integrity, follow up students with consent, connect converts to responsible local church care, and coordinate with other churches when a campus requires shared school-facing work.\n\n## Start Here\n\n- [Training Manuals](/training)\n- [Operating Documents](/operating)\n- [Student Missionary Training Manual](/training/student-missionary-training-manual)\n- [Knowing Christ Bible Study Manual](/training/knowing-christ-bible-study-manual)\n\n## Public Use Note\n\nThese materials are pilot-ready training drafts for pastoral, section, district, and NYD review. Local churches should confirm school requirements, safeguarding expectations, data privacy practices, and pastoral approval before public campus ministry.\n`
  );

  fs.writeFileSync(
    path.join(docsRoot, 'training', 'index.md'),
    `---\ntitle: Training Manuals\nsidebar_position: 1\n---\n\n# Training Manuals\n\nThis section contains the reproducible XAPH training manual set for local-church-led campus ministry.\n\n1. [Training System Overview And Replication Guide](/training/training-system-overview-and-replication-guide)\n2. [Pastor Training Manual](/training/pastor-training-manual)\n3. [Local Church Leader And Coordinator Training Manual](/training/local-church-leader-and-coordinator-training-manual)\n4. [Student Missionary Training Manual](/training/student-missionary-training-manual)\n5. [Facilitator Guide - Train The Trainer Manual](/training/facilitator-guide-train-the-trainer-manual)\n6. [Training Assessment And Completion Packet](/training/training-assessment-and-completion-packet)\n7. [Training Scenario And Role-Play Library](/training/training-scenario-and-role-play-library)\n8. [Visual Learning Notes And Quick References](/training/visual-learning-notes-and-quick-references)\n9. [Campus Ministry Starter Kit](/training/campus-ministry-starter-kit)\n10. [Knowing Christ Bible Study Manual](/training/knowing-christ-bible-study-manual)\n`
  );

  fs.writeFileSync(
    path.join(docsRoot, 'operating', 'index.md'),
    `---\ntitle: Operating Documents\nsidebar_position: 1\n---\n\n# Operating Documents\n\nThis section contains the forms, covenants, policies, guides, and templates that support the training manuals.\n\nUse these documents to keep campus ministry local-church-owned, pastor-approved, school-appropriate, consent-based, and accountable.\n`
  );
}

function convertMarkdown(raw, file) {
  const title = extractTitle(raw) ?? titleFromSlug(file.slug);
  let body = raw.trim();
  body = body.replace(/^# .+\n+/, '');
  body = body.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, (_, target, label) => {
    const resolved = resolveWikiTarget(target);
    return resolved ? `[${label}](${resolved})` : label;
  });
  body = body.replace(/\[\[([^\]]+)\]\]/g, (_, target) => {
    const label = path.basename(target.replace(/\.md$/, ''));
    const resolved = resolveWikiTarget(target);
    return resolved ? `[${label}](${resolved})` : label;
  });

  return `---\ntitle: ${yamlString(title)}\nsidebar_position: ${file.position + 1}\n---\n\n# ${title}\n\n${body}\n`;
}

function extractTitle(raw) {
  const match = raw.match(/^#\s+(.+)$/m);
  return match?.[1]?.trim();
}

function titleFromSlug(slug) {
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function resolveWikiTarget(target) {
  const clean = target.replace(/\.md$/, '').replace(/^\.\.\//, '');
  const normalized = normalizeKey(clean);
  if (linkMap.has(normalized)) {
    return linkMap.get(normalized);
  }

  const basename = normalizeKey(path.basename(clean));
  if (linkMap.has(basename)) {
    return linkMap.get(basename);
  }

  return null;
}

function normalizeKey(value) {
  return value
    .replace(/\\/g, '/')
    .replace(/\.md$/, '')
    .replace(/^Projects\/NYD\/XAPH\//, '')
    .replace(/^\.\.\//, '')
    .toLowerCase()
    .trim();
}

function yamlString(value) {
  return JSON.stringify(value);
}
