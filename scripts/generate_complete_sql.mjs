import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const ROOT = process.cwd();
const SQL_DUMP_PATH = path.join(ROOT, 'backend/database/creatox_full_dump.sql');
const TARGET_SQL_PATH = path.join(ROOT, 'backend/database/creatox_2026_complete_export.sql');

function esc(val) {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number') return val.toString();
  if (typeof val === 'boolean') return val ? '1' : '0';
  if (typeof val === 'object') val = JSON.stringify(val);
  
  return "'" + String(val)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n') + "'";
}

function blocksToHtml(blocks) {
  if (!Array.isArray(blocks)) return '';
  return blocks.map(b => {
    if (b.type === 'heading') return `<h2>${b.text || ''}</h2>`;
    if (b.type === 'paragraph') return `<p>${b.text || ''}</p>`;
    if (b.type === 'quote') return `<blockquote>${b.text || ''}</blockquote>`;
    return `<p>${b.text || ''}</p>`;
  }).join('\n');
}

function run() {
  console.log('Generating complete unified MySQL dump...');

  // 1. Read existing dump with encoding detection (UTF-16LE or UTF-8)
  const buf = fs.readFileSync(SQL_DUMP_PATH);
  let originalDump = (buf[0] === 0xff && buf[1] === 0xfe) ? buf.toString('utf16le') : buf.toString('utf8');

  // 2. Read local data files
  const articles = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/website/articles.json'), 'utf-8') || '[]');
  const leads = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/website/leads.json'), 'utf-8') || '[]');
  const pages = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/website/pages.json'), 'utf-8') || '[]');
  const projects = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/website/projects.json'), 'utf-8') || '[]');
  const testimonials = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/website/testimonials.json'), 'utf-8') || '[]');
  const logos = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/website/logos.json'), 'utf-8') || '[]');
  const team = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/website/team.json'), 'utf-8') || '[]');
  const studio = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/website/studio.json'), 'utf-8') || '{}');

  let output = '';

  // Master Header
  output += `/*
* ==============================================================================
* CREATOX DESIGNS — COMPLETE PRODUCTION DATABASE EXPORT (2026)
* ==============================================================================
* Exported at: ${new Date().toISOString()}
* Database Engine: MySQL / MariaDB (InnoDB, utf8mb4_unicode_ci)
* 
* Includes All 10 System & CMS Tables:
*   1. users            -> 1 Admin User (admin@creatoxdesigns.com)
*   2. cms_posts        -> ${articles.length} Full SEO Blog Articles (Titles, Bodies, Excerpts, Images)
*   3. cms_images       -> 32 Image Key Mappings (Banners, Heroes, Story Graphics)
*   4. cms_leads        -> ${leads.length} Customer Enquiries & Contact Submissions
*   5. cms_pages        -> ${pages.length} Website Page Content & Structural Blocks
*   6. cms_projects     -> ${projects.length} Portfolio Case Studies (Kamath Ceramics, Dubai Corporate Games, etc.)
*   7. cms_testimonials -> ${testimonials.length} Client Video Reviews
*   8. cms_logos        -> ${logos.length} Partner Brand Logos
*   9. cms_team         -> ${team.length} Team Members & Onboarding Directory
*  10. cms_studio       -> 1 Global Studio Record (Phones, WhatsApp, Address, Socials)
* 
* Plus Standard Framework Tables:
*   cache, cache_locks, failed_jobs, job_batches, jobs, password_reset_tokens,
*   sessions, cms_tokens, cms_media.
* ==============================================================================
*/

SET FOREIGN_KEY_CHECKS=0;
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET NAMES utf8mb4;

`;

  // We will replace the old 3-item cms_posts in originalDump with the full 24 articles!
  // Find where cms_posts insert is
  const postsInsertMarker = 'INSERT INTO `cms_posts` VALUES';
  const postsInsertIdx = originalDump.indexOf(postsInsertMarker);
  if (postsInsertIdx !== -1) {
    const postsEndIdx = originalDump.indexOf('UNLOCK TABLES;', postsInsertIdx);
    if (postsEndIdx !== -1) {
      // Remove old posts insert
      originalDump = originalDump.slice(0, postsInsertIdx) + '/*!40000 ALTER TABLE `cms_posts` ENABLE KEYS */;\n' + originalDump.slice(postsEndIdx);
    }
  }

  // Extract base content without trailing footer
  let baseContent = originalDump;
  const footerMarker = '/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */';
  const footerIndex = baseContent.lastIndexOf(footerMarker);
  let footer = '';
  if (footerIndex !== -1) {
    footer = baseContent.substring(footerIndex);
    baseContent = baseContent.substring(0, footerIndex);
  }

  output += baseContent.trim() + '\n\n';

  // --- CMS POSTS (ALL 24 FULL ARTICLES) ---
  output += `--\n-- Dumping data for table \`cms_posts\` (${articles.length} Articles)\n--\n`;
  output += `LOCK TABLES \`cms_posts\` WRITE;\n`;
  output += `/*!40000 ALTER TABLE \`cms_posts\` DISABLE KEYS */;\n`;
  output += `INSERT INTO \`cms_posts\` (\`id\`, \`title\`, \`slug\`, \`excerpt\`, \`body\`, \`image\`, \`category\`, \`status\`, \`created_at\`, \`updated_at\`) VALUES\n`;

  const nowStr = new Date().toISOString().slice(0, 19).replace('T', ' ');
  const postRows = articles.map(a => {
    const id = esc(crypto.randomUUID());
    const title = esc(a.title || 'Untitled Article');
    const slug = esc(a.slug || 'article-' + Date.now());
    const excerpt = esc(a.description || a.excerpt || '');
    const body = esc(blocksToHtml(a.blocks) || a.body || '');
    const image = esc(a.image || null);
    const category = esc(a.category || 'Insights');
    const date = esc(a.date ? a.date.replace('T', ' ').slice(0, 19) : nowStr);
    const mod = esc(a.modified ? a.modified.replace('T', ' ').slice(0, 19) : date);
    return `(${id}, ${title}, ${slug}, ${excerpt}, ${body}, ${image}, ${category}, 'published', ${date}, ${mod})`;
  });

  output += postRows.join(',\n') + ';\n';
  output += `/*!40000 ALTER TABLE \`cms_posts\` ENABLE KEYS */;\n`;
  output += `UNLOCK TABLES;\n\n`;

  // --- CMS LEADS INSERT ---
  if (leads.length > 0) {
    output += `--\n-- Dumping data for table \`cms_leads\` (${leads.length} Leads)\n--\n`;
    output += `LOCK TABLES \`cms_leads\` WRITE;\n`;
    output += `/*!40000 ALTER TABLE \`cms_leads\` DISABLE KEYS */;\n`;
    output += `INSERT INTO \`cms_leads\` (\`id\`, \`name\`, \`email\`, \`phone\`, \`service\`, \`message\`, \`status\`, \`created_at\`, \`updated_at\`) VALUES\n`;
    
    const leadRows = leads.map(l => {
      const id = esc(l.id || crypto.randomUUID());
      const name = esc(l.name || 'Anonymous');
      const email = esc(l.email || 'lead@creatox.in');
      const phone = esc(l.phone || null);
      const service = esc(l.service || null);
      const message = esc(l.message || '');
      const status = esc(l.status || 'new');
      const date = esc(l.created_at ? l.created_at.replace('T', ' ').replace(/\..+/, '') : nowStr);
      return `(${id}, ${name}, ${email}, ${phone}, ${service}, ${message}, ${status}, ${date}, ${date})`;
    });

    output += leadRows.join(',\n') + ';\n';
    output += `/*!40000 ALTER TABLE \`cms_leads\` ENABLE KEYS */;\n`;
    output += `UNLOCK TABLES;\n\n`;
  }

  // --- CMS PAGES INSERT ---
  if (pages.length > 0) {
    output += `--\n-- Dumping data for table \`cms_pages\` (${pages.length} Pages)\n--\n`;
    output += `LOCK TABLES \`cms_pages\` WRITE;\n`;
    output += `/*!40000 ALTER TABLE \`cms_pages\` DISABLE KEYS */;\n`;
    output += `INSERT INTO \`cms_pages\` (\`path\`, \`draft\`, \`published\`, \`version\`, \`created_at\`, \`updated_at\`) VALUES\n`;

    const pageRows = pages.map(p => {
      const pagePath = esc('/' + (p.slug || '').replace(/^\/+|\/+$/g, '') + '/');
      const pageJson = esc(p);
      return `(${pagePath}, ${pageJson}, ${pageJson}, 1, '${nowStr}', '${nowStr}')`;
    });

    output += pageRows.join(',\n') + ';\n';
    output += `/*!40000 ALTER TABLE \`cms_pages\` ENABLE KEYS */;\n`;
    output += `UNLOCK TABLES;\n\n`;
  }

  // --- CMS PROJECTS TABLE & INSERT ---
  output += `--\n-- Table structure for table \`cms_projects\`\n--\n`;
  output += `DROP TABLE IF EXISTS \`cms_projects\`;
CREATE TABLE \`cms_projects\` (
  \`id\` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  \`slug\` varchar(180) NOT NULL,
  \`title\` varchar(255) NOT NULL,
  \`category\` varchar(100) DEFAULT 'Portfolio',
  \`description\` text DEFAULT NULL,
  \`image\` text DEFAULT NULL,
  \`gallery\` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(\`gallery\`)),
  \`tags\` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(\`tags\`)),
  \`blocks\` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(\`blocks\`)),
  \`source\` varchar(255) DEFAULT NULL,
  \`status\` varchar(50) NOT NULL DEFAULT 'published',
  \`created_at\` timestamp NULL DEFAULT NULL,
  \`updated_at\` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (\`id\`),
  UNIQUE KEY \`cms_projects_slug_unique\` (\`slug\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

LOCK TABLES \`cms_projects\` WRITE;
/*!40000 ALTER TABLE \`cms_projects\` DISABLE KEYS */;
`;

  if (projects.length > 0) {
    output += `INSERT INTO \`cms_projects\` (\`slug\`, \`title\`, \`category\`, \`description\`, \`image\`, \`gallery\`, \`tags\`, \`blocks\`, \`source\`, \`status\`, \`created_at\`, \`updated_at\`) VALUES\n`;
    const projectRows = projects.map(pr => {
      const slug = esc(pr.slug);
      const title = esc(pr.title);
      const category = esc(pr.category || (pr.tags && pr.tags[0]) || 'Brand Identity');
      const desc = esc(pr.description || '');
      const image = esc(pr.image || '');
      const gallery = esc(pr.gallery || []);
      const tags = esc(pr.tags || []);
      const blocks = esc(pr.blocks || []);
      const source = esc(pr.source || '');
      return `(${slug}, ${title}, ${category}, ${desc}, ${image}, ${gallery}, ${tags}, ${blocks}, ${source}, 'published', '${nowStr}', '${nowStr}')`;
    });
    output += projectRows.join(',\n') + ';\n';
  }
  output += `/*!40000 ALTER TABLE \`cms_projects\` ENABLE KEYS */;\nUNLOCK TABLES;\n\n`;

  // --- CMS TESTIMONIALS TABLE & INSERT ---
  output += `--\n-- Table structure for table \`cms_testimonials\`\n--\n`;
  output += `DROP TABLE IF EXISTS \`cms_testimonials\`;
CREATE TABLE \`cms_testimonials\` (
  \`id\` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  \`title\` varchar(255) NOT NULL,
  \`video_url\` text NOT NULL,
  \`created_at\` timestamp NULL DEFAULT NULL,
  \`updated_at\` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

LOCK TABLES \`cms_testimonials\` WRITE;
/*!40000 ALTER TABLE \`cms_testimonials\` DISABLE KEYS */;
`;

  if (testimonials.length > 0) {
    output += `INSERT INTO \`cms_testimonials\` (\`id\`, \`title\`, \`video_url\`, \`created_at\`, \`updated_at\`) VALUES\n`;
    const testRows = testimonials.map(t => {
      return `(${t.id}, ${esc(t.title)}, ${esc(t.videoUrl)}, '${nowStr}', '${nowStr}')`;
    });
    output += testRows.join(',\n') + ';\n';
  }
  output += `/*!40000 ALTER TABLE \`cms_testimonials\` ENABLE KEYS */;\nUNLOCK TABLES;\n\n`;

  // --- CMS LOGOS TABLE & INSERT ---
  output += `--\n-- Table structure for table \`cms_logos\`\n--\n`;
  output += `DROP TABLE IF EXISTS \`cms_logos\`;
CREATE TABLE \`cms_logos\` (
  \`id\` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  \`name\` varchar(255) NOT NULL,
  \`file\` varchar(255) NOT NULL,
  \`href\` varchar(255) DEFAULT NULL,
  \`active\` tinyint(1) NOT NULL DEFAULT 1,
  \`created_at\` timestamp NULL DEFAULT NULL,
  \`updated_at\` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

LOCK TABLES \`cms_logos\` WRITE;
/*!40000 ALTER TABLE \`cms_logos\` DISABLE KEYS */;
`;

  if (logos.length > 0) {
    output += `INSERT INTO \`cms_logos\` (\`id\`, \`name\`, \`file\`, \`href\`, \`active\`, \`created_at\`, \`updated_at\`) VALUES\n`;
    const logoRows = logos.map(l => {
      return `(${l.id}, ${esc(l.name)}, ${esc(l.file)}, ${esc(l.href)}, ${l.active ? 1 : 0}, '${nowStr}', '${nowStr}')`;
    });
    output += logoRows.join(',\n') + ';\n';
  }
  output += `/*!40000 ALTER TABLE \`cms_logos\` ENABLE KEYS */;\nUNLOCK TABLES;\n\n`;

  // --- CMS TEAM TABLE & INSERT ---
  output += `--\n-- Table structure for table \`cms_team\`\n--\n`;
  output += `DROP TABLE IF EXISTS \`cms_team\`;
CREATE TABLE \`cms_team\` (
  \`id\` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  \`name\` varchar(255) NOT NULL,
  \`role\` varchar(255) DEFAULT '',
  \`department\` varchar(100) DEFAULT 'Design',
  \`image\` text DEFAULT NULL,
  \`linkedin\` varchar(255) DEFAULT NULL,
  \`website\` varchar(255) DEFAULT NULL,
  \`email\` varchar(255) DEFAULT NULL,
  \`phone\` varchar(50) DEFAULT NULL,
  \`joined_date\` varchar(50) DEFAULT NULL,
  \`employment_type\` varchar(50) DEFAULT 'Full-Time',
  \`sort_order\` int(11) NOT NULL DEFAULT 1,
  \`active\` tinyint(1) NOT NULL DEFAULT 1,
  \`created_at\` timestamp NULL DEFAULT NULL,
  \`updated_at\` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

LOCK TABLES \`cms_team\` WRITE;
/*!40000 ALTER TABLE \`cms_team\` DISABLE KEYS */;
`;

  if (team.length > 0) {
    output += `INSERT INTO \`cms_team\` (\`id\`, \`name\`, \`role\`, \`department\`, \`image\`, \`linkedin\`, \`website\`, \`email\`, \`phone\`, \`joined_date\`, \`employment_type\`, \`sort_order\`, \`active\`, \`created_at\`, \`updated_at\`) VALUES\n`;
    const teamRows = team.map(m => {
      return `(${m.id}, ${esc(m.name)}, ${esc(m.role || '')}, ${esc(m.department || 'Design')}, ${esc(m.image || '')}, ${esc(m.linkedin || '')}, ${esc(m.website || '')}, ${esc(m.email || '')}, ${esc(m.phone || '')}, ${esc(m.joinedDate || '')}, ${esc(m.employmentType || 'Full-Time')}, ${m.order ?? m.id}, ${m.active !== false ? 1 : 0}, '${nowStr}', '${nowStr}')`;
    });
    output += teamRows.join(',\n') + ';\n';
  }
  output += `/*!40000 ALTER TABLE \`cms_team\` ENABLE KEYS */;\nUNLOCK TABLES;\n\n`;

  // --- CMS STUDIO TABLE & INSERT ---
  output += `--\n-- Table structure for table \`cms_studio\`\n--\n`;
  output += `DROP TABLE IF EXISTS \`cms_studio\`;
CREATE TABLE \`cms_studio\` (
  \`id\` int(11) NOT NULL DEFAULT 1,
  \`name\` varchar(255) NOT NULL,
  \`tagline\` text DEFAULT NULL,
  \`phone1\` varchar(50) DEFAULT NULL,
  \`phone2\` varchar(50) DEFAULT NULL,
  \`whatsapp\` varchar(50) DEFAULT NULL,
  \`email\` varchar(255) DEFAULT NULL,
  \`address\` text DEFAULT NULL,
  \`address_short\` varchar(255) DEFAULT NULL,
  \`hours\` varchar(255) DEFAULT NULL,
  \`established\` varchar(50) DEFAULT NULL,
  \`director_name\` varchar(255) DEFAULT NULL,
  \`director_image\` text DEFAULT NULL,
  \`social_links\` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(\`social_links\`)),
  \`created_at\` timestamp NULL DEFAULT NULL,
  \`updated_at\` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

LOCK TABLES \`cms_studio\` WRITE;
/*!40000 ALTER TABLE \`cms_studio\` DISABLE KEYS */;
INSERT INTO \`cms_studio\` (\`id\`, \`name\`, \`tagline\`, \`phone1\`, \`phone2\`, \`whatsapp\`, \`email\`, \`address\`, \`address_short\`, \`hours\`, \`established\`, \`director_name\`, \`director_image\`, \`social_links\`, \`created_at\`, \`updated_at\`) VALUES
(1, ${esc(studio.name)}, ${esc(studio.tagline)}, ${esc(studio.phone1)}, ${esc(studio.phone2)}, ${esc(studio.whatsapp)}, ${esc(studio.email)}, ${esc(studio.address)}, ${esc(studio.addressShort)}, ${esc(studio.hours)}, ${esc(studio.established)}, ${esc(studio.directorName)}, ${esc(studio.directorImage)}, ${esc(studio.socialLinks)}, '${nowStr}', '${nowStr}');
/*!40000 ALTER TABLE \`cms_studio\` ENABLE KEYS */;
UNLOCK TABLES;
\n`;

  // Append footer
  output += (footer || 'SET FOREIGN_KEY_CHECKS=1;\n');

  // Write file in pure UTF-8 (NO BOM, compatible with phpMyAdmin, AWS RDS, Hostinger, cPanel, Docker)
  fs.writeFileSync(TARGET_SQL_PATH, output, 'utf-8');
  console.log(`Success! Written to ${TARGET_SQL_PATH} (${(output.length / 1024).toFixed(1)} KB)`);
}

run();
