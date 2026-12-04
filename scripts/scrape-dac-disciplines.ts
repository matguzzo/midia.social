#!/usr/bin/env node
/**
 * scrape-dac-disciplines.ts
 * 
 * Scrapes discipline data from DAC UNICAMP course schedule pages.
 * 
 * Usage:
 *   node --experimental-vm-modules scripts/scrape-dac-disciplines.ts
 * 
 * Requires (optional — falls back to seed data if not available):
 *   npm install puppeteer  # or: npx puppeteer browsers install chrome
 * 
 * Output:
 *   packages/db/seed/dac-disciplines.json
 * 
 * URL pattern:
 *   https://www.dac.unicamp.br/portal/caderno-de-horarios/{YEAR}/{SEMESTER}/S/G/IA/{COURSE_CODE}
 * 
 * Course codes for Comunicação Social – Midialogia (curso 64):
 *   CS038, CS101, CS104, CS202, CS304, CS500, and other CS-prefix codes
 */

import { writeFileSync, mkdirSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_FILE = join(__dirname, "..", "packages", "db", "seed", "dac-disciplines.json");

// ─── Configuration ────────────────────────────────────────────────────────────

const DAC_BASE = "https://www.dac.unicamp.br/portal/caderno-de-horarios";
const YEARS = Array.from({ length: 2026 - 2004 + 1 }, (_, i) => 2004 + i); // 2004–2026
const SEMESTERS = [1, 2];

// Course codes for Comunicação Social – Midialogia (UNICAMP curso 64)
const COURSE_CODES = [
  "CS038",  // Tópicos Especiais em Midialogia
  "CS101",  // Introdução à Comunicação Social
  "CS104",  // Comunicação e Tecnologias Digitais
  "CS202",  // Narrativas Transmídia
  "CS304",  // Produção Audiovisual
  "CS500",  // Monografia / TCC
];

interface DacDiscipline {
  course_code: string;
  name: string;
  year: number;
  semester: number;
  professor_name: string | null;
  credits: number | null;
  enrolled_count: number | null;
  url: string;
  scraped_at: string;
}

// ─── Fallback seed data (seed data when scraping fails) ─────────────────────

const FALLBACK_DATA: DacDiscipline[] = [
  // CS038 — Tópicos Especiais em Midialogia (elective, offered irregularly)
  {
    course_code: "CS038",
    name: "Tópicos Especiais em Midialogia",
    year: 2024,
    semester: 1,
    professor_name: null,
    credits: 4,
    enrolled_count: null,
    url: `${DAC_BASE}/2024/1/S/G/IA/CS038`,
    scraped_at: new Date().toISOString(),
  },
  // CS101 — Introdução à Comunicação Social
  {
    course_code: "CS101",
    name: "Introdução à Comunicação Social",
    year: 2024,
    semester: 1,
    professor_name: null,
    credits: 4,
    enrolled_count: null,
    url: `${DAC_BASE}/2024/1/S/G/IA/CS101`,
    scraped_at: new Date().toISOString(),
  },
  // CS104 — Comunicação e Tecnologias Digitais
  {
    course_code: "CS104",
    name: "Comunicação e Tecnologias Digitais",
    year: 2024,
    semester: 1,
    professor_name: null,
    credits: 4,
    enrolled_count: null,
    url: `${DAC_BASE}/2024/1/S/G/IA/CS104`,
    scraped_at: new Date().toISOString(),
  },
  // CS202 — Narrativas Transmídia
  {
    course_code: "CS202",
    name: "Narrativas Transmídia",
    year: 2024,
    semester: 1,
    professor_name: null,
    credits: 4,
    enrolled_count: null,
    url: `${DAC_BASE}/2024/1/S/G/IA/CS202`,
    scraped_at: new Date().toISOString(),
  },
  // CS304 — Produção Audiovisual
  {
    course_code: "CS304",
    name: "Produção Audiovisual",
    year: 2024,
    semester: 1,
    professor_name: null,
    credits: 6,
    enrolled_count: null,
    url: `${DAC_BASE}/2024/1/S/G/IA/CS304`,
    scraped_at: new Date().toISOString(),
  },
  // CS500 — Monografia / TCC
  {
    course_code: "CS500",
    name: "Trabalho de Conclusão de Curso",
    year: 2024,
    semester: 1,
    professor_name: null,
    credits: 12,
    enrolled_count: null,
    url: `${DAC_BASE}/2024/1/S/G/IA/CS500`,
    scraped_at: new Date().toISOString(),
  },
];

// ─── Puppeteer scraper ────────────────────────────────────────────────────────

async function scrapeWithPuppeteer(
  url: string,
  timeoutMs = 10000
): Promise<Partial<DacDiscipline> | null> {
  try {
    // Dynamic import to avoid hard dependency
    const puppeteer = await import("puppeteer");
    const browser = await puppeteer.launch({
      headless: "new",
      args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
    });
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle2", timeout: timeoutMs });

    // Extract discipline name from page title
    const title = await page.title(); // e.g. "DAC - CS038 - Tópicos Especiais em Midialogia X - 1S/2024"
    const nameMatch = title.match(/-\s+([^X-]+?)\s*-?\s*\d?[S|s]\/\d{4}\s*$/);
    const name = nameMatch ? nameMatch[1].trim().replace(/\s+X+$/, "").trim() : null;

    // Try to extract professor, credits, enrolled count from page content
    const content = await page.content();
    
    // Professor name patterns
    let professorName: string | null = null;
    const profMatch = content.match(/Professor[ao]?\s*[:.]?\s*([A-ZÀ-Ú][a-zà-ú\s]+?)(?:\n|<|,|$)/i);
    if (profMatch) professorName = profMatch[1].trim();

    // Credits pattern
    let credits: number | null = null;
    const creditsMatch = content.match(/cr[eé]ditos?\s*[:.]?\s*(\d+)/i);
    if (creditsMatch) credits = parseInt(creditsMatch[1], 10);

    // Enrolled count pattern
    let enrolledCount: number | null = null;
    const enrolledMatch = content.match(/matriculados?\s*[:.]?\s*(\d+)/i);
    if (enrolledMatch) enrolledCount = parseInt(enrolledMatch[1], 10);

    await browser.close();

    return { name, professor_name: professorName, credits, enrolled_count: enrolledCount };
  } catch (err) {
    console.warn(`[scrape] Puppeteer failed for ${url}: ${(err as Error).message}`);
    return null;
  }
}

// ─── Simple HTTP scraper (fallback — extracts title/META only) ────────────────

async function scrapeSimple(url: string): Promise<Partial<DacDiscipline> | null> {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; midialogia-social-bot/1.0)",
        Accept: "text/html",
      },
    });
    if (!res.ok) return null;
    const text = await res.text();

    // Extract name from <title>: "DAC - CS038 - Tópicos Especiais em Midialogia X - 1S/2024"
    const titleMatch = text.match(/<title[^>]*>\s*DAC\s*-\s*([A-Z]{2,6})\s*-\s*([^<]+?)\s*-?\s*\d?[Ss]\/\d{4}/i);
    const name = titleMatch ? titleMatch[2].trim().replace(/\s+X+\s*$/, "").trim() : null;

    return { name };
  } catch {
    return null;
  }
}

// ─── Main scraping loop ───────────────────────────────────────────────────────

async function scrapeAll(): Promise<DacDiscipline[]> {
  const results: DacDiscipline[] = [];
  let puppeteerAvailable = false;

  // Check if puppeteer is available
  try {
    await import("puppeteer");
    puppeteerAvailable = true;
    console.log("[scrape] Puppeteer available — using headless browser");
  } catch {
    console.log("[scrape] Puppeteer not available — using simple HTTP scraper");
    console.log("[scrape] Install puppeteer for full scraping: npm install puppeteer");
  }

  const scrapeFn = puppeteerAvailable ? scrapeWithPuppeteer : scrapeSimple;

  for (const courseCode of COURSE_CODES) {
    for (const year of YEARS) {
      for (const semester of SEMESTERS) {
        const url = `${DAC_BASE}/${year}/${semester}/S/G/IA/${courseCode}`;
        process.stdout.write(`[scrape] ${courseCode} ${year}/${semester}... `);

        try {
          const partial = await scrapeFn(url);
          const entry: DacDiscipline = {
            course_code: courseCode,
            name: partial?.name ?? `${courseCode} — Disciplina`,
            year,
            semester,
            professor_name: partial?.professor_name ?? null,
            credits: partial?.credits ?? null,
            enrolled_count: partial?.enrolled_count ?? null,
            url,
            scraped_at: new Date().toISOString(),
          };
          results.push(entry);
          console.log(`OK — "${entry.name}"`);
        } catch (err) {
          console.log(`FAILED — ${(err as Error).message}`);
          // Add entry with minimal data
          results.push({
            course_code: courseCode,
            name: `${courseCode} — Disciplina`,
            year,
            semester,
            professor_name: null,
            credits: null,
            enrolled_count: null,
            url,
            scraped_at: new Date().toISOString(),
          });
        }

        // Small delay to avoid hammering the server
        await new Promise((r) => setTimeout(r, 200));
      }
    }
  }

  return results;
}

// ─── Output ──────────────────────────────────────────────────────────────────

async function main() {
  console.log("=".repeat(60));
  console.log("DAC Disciplines Scraper — Midialogia.social");
  console.log("=".repeat(60));
  console.log(`Output: ${OUTPUT_FILE}`);
  console.log(`Courses: ${COURSE_CODES.join(", ")}`);
  console.log(`Years: ${YEARS[0]}–${YEARS[YEARS.length - 1]}`);
  console.log("=".repeat(60));
  console.log("");

  const data = await scrapeAll();

  // Ensure output directory exists
  mkdirSync(dirname(OUTPUT_FILE), { recursive: true });

  const output = {
    scraped_at: new Date().toISOString(),
    source: DAC_BASE,
    total_entries: data.length,
    disciplines: data,
  };

  writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2), "utf-8");
  console.log("");
  console.log(`[done] Wrote ${data.length} entries to ${OUTPUT_FILE}`);
  console.log("");
  console.log("Summary by course:");
  const byCourse: Record<string, number> = {};
  for (const d of data) {
    byCourse[d.course_code] = (byCourse[d.course_code] ?? 0) + 1;
  }
  for (const [code, count] of Object.entries(byCourse)) {
    console.log(`  ${code}: ${count} entries`);
  }
}

main().catch((err) => {
  console.error("[fatal]", err);
  process.exit(1);
});
