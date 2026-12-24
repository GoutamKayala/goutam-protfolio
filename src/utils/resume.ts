import type { jsPDF } from 'jspdf';
import type { ProfileData, ProjectItem, SkillCategory } from '../../shared/types.ts';
import { isSafeUrl } from './validation.ts';

const SKILL_CATEGORY_ORDER: SkillCategory[] = [
  'Programming Languages',
  'Frontend',
  'Backend',
  'Database',
  'Developer Tools',
  'Core Computer Science',
];

function pdfText(value: string): string {
  return value
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2022/g, '-')
    .replace(/\u00B7/g, '|')
    .trim();
}

export async function buildResumePdf(
  profile: ProfileData,
  projects: ProjectItem[],
): Promise<jsPDF> {
  const { jsPDF: JsPDF } = await import('jspdf');
  const doc = new JsPDF({ unit: 'pt', format: 'a4', orientation: 'portrait' });
  const pageWidth = doc.internal.pageSize.getWidth(); // 595.28
  const pageHeight = doc.internal.pageSize.getHeight(); // 841.89
  const marginX = 40;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 30;

  let y = 0;

  // Palette matching Studio Platinum & Royal Sapphire theme
  const ink = [15, 23, 42] as const; // #0F172A
  const body = [51, 65, 85] as const; // #334155
  const muted = [100, 116, 139] as const; // #64748B
  const accent = [30, 64, 175] as const; // #1E40AF
  const rule = [203, 213, 225] as const; // #CBD5E1

  const ensureSpace = (needed: number) => {
    if (y + needed > bottomLimit) {
      doc.addPage();
      doc.setFillColor(...accent);
      doc.rect(0, 0, pageWidth, 4, 'F');
      y = 34;
    }
  };

  const drawSectionHeader = (title: string) => {
    ensureSpace(26);
    y += 9;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...accent);
    doc.text(pdfText(title).toUpperCase(), marginX, y);
    y += 4;
    doc.setDrawColor(...rule);
    doc.setLineWidth(0.7);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 12;
  };

  // Top accent ribbon
  doc.setFillColor(...accent);
  doc.rect(0, 0, pageWidth, 5, 'F');

  // Header block
  y = 34;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(21);
  doc.setTextColor(...ink);
  doc.text(pdfText(profile.name), marginX, y);

  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.8);
  doc.setTextColor(...accent);
  doc.text(pdfText(profile.role), marginX, y);

  // Contact strip with clickable links
  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  const contactItems: Array<{ label: string; url?: string }> = [
    { label: profile.email, url: `mailto:${profile.email}` },
    ...(profile.phone
      ? [{ label: profile.phone, url: `tel:${profile.phone.replace(/\s+/g, '')}` }]
      : []),
    ...(profile.githubUrl && isSafeUrl(profile.githubUrl)
      ? [{ label: profile.githubUrl.replace(/^https?:\/\/(www\.)?/, ''), url: profile.githubUrl }]
      : []),
    ...(profile.linkedinUrl && isSafeUrl(profile.linkedinUrl)
      ? [{ label: profile.linkedinUrl.replace(/^https?:\/\/(www\.)?/, ''), url: profile.linkedinUrl }]
      : []),
  ];

  let cx = marginX;
  contactItems.forEach((item, idx) => {
    const label = pdfText(item.label);
    const labelW = doc.getTextWidth(label);
    const sep = idx > 0 ? '  |  ' : '';
    const sepW = sep ? doc.getTextWidth(sep) : 0;

    if (cx + sepW + labelW > pageWidth - marginX) {
      cx = marginX;
      y += 11;
    } else if (sep) {
      doc.setTextColor(...muted);
      doc.text(sep, cx, y);
      cx += sepW;
    }

    doc.setTextColor(...body);
    if (item.url) {
      doc.textWithLink(label, cx, y, { url: item.url });
    } else {
      doc.text(label, cx, y);
    }
    cx += labelW;
  });

  // Subtle divider below header
  y += 8;
  doc.setDrawColor(...ink);
  doc.setLineWidth(0.9);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 4;

  // SUMMARY
  drawSectionHeader('Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...body);
  const summaryLines = doc.splitTextToSize(pdfText(profile.heroIntro), contentWidth) as string[];
  doc.text(summaryLines, marginX, y);
  y += summaryLines.length * 11.8 + 1;

  // EDUCATION
  const educationItems = profile.timeline.filter((item) => item.kind === 'Education');
  if (educationItems.length > 0) {
    drawSectionHeader('Education');
    educationItems.forEach((item) => {
      ensureSpace(38);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...ink);
      doc.text(pdfText(item.title), marginX, y);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.4);
      doc.setTextColor(...accent);
      doc.text(pdfText(item.period), pageWidth - marginX, y, { align: 'right' });

      y += 11.5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(...body);
      const orgText = item.highlight
        ? `${pdfText(item.organization)}  |  ${pdfText(item.highlight)}`
        : pdfText(item.organization);
      doc.text(orgText, marginX, y);
      y += 11;

      const descLines = doc.splitTextToSize(pdfText(item.description), contentWidth) as string[];
      doc.setFontSize(8.2);
      doc.setTextColor(...muted);
      doc.text(descLines, marginX, y);
      y += descLines.length * 10.6 + 5;
    });
  }

  // TECHNICAL SKILLS
  drawSectionHeader('Technical Skills');
  SKILL_CATEGORY_ORDER.forEach((category) => {
    const items = profile.skills.filter((s) => s.category === category).map((s) => pdfText(s.name));
    if (items.length === 0) return;

    const label = `${pdfText(category)}: `;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    const labelW = doc.getTextWidth(label);
    const valueLines = doc.splitTextToSize(items.join(', '), contentWidth - labelW) as string[];
    ensureSpace(valueLines.length * 11 + 3);

    doc.setTextColor(...ink);
    doc.text(label, marginX, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...body);
    doc.text(valueLines, marginX + labelW, y);
    y += Math.max(1, valueLines.length) * 11.2;
  });

  // FEATURED PROJECTS
  if (projects.length > 0) {
    drawSectionHeader('Projects');
    projects.forEach((project) => {
      const descLines = doc.splitTextToSize(pdfText(project.description), contentWidth) as string[];
      const highlightSlice = project.highlights.slice(0, 3);
      ensureSpace(36 + descLines.length * 10.8 + highlightSlice.length * 10.2);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...ink);
      doc.text(pdfText(project.title), marginX, y);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...muted);
      doc.text(pdfText(project.category), pageWidth - marginX, y, { align: 'right' });
      y += 11;

      // Meta line: Verified tech stack & links only
      const metaParts: Array<{ text: string; url?: string }> = [];
      if (project.techStack.length > 0) {
        metaParts.push({ text: `Tech: ${project.techStack.map(pdfText).join(', ')}` });
      }
      if (project.githubUrl && isSafeUrl(project.githubUrl)) {
        metaParts.push({ text: 'GitHub', url: project.githubUrl });
      }
      if (project.liveUrl && isSafeUrl(project.liveUrl)) {
        metaParts.push({ text: 'Live Demo', url: project.liveUrl });
      }
      if (metaParts.length > 0) {
        let mx = marginX;
        doc.setFontSize(8.2);
        metaParts.forEach((part, idx) => {
          if (idx > 0) {
            doc.setTextColor(...muted);
            const sep = '  |  ';
            doc.text(sep, mx, y);
            mx += doc.getTextWidth(sep);
          }
          if (part.url) {
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(...accent);
            doc.textWithLink(part.text, mx, y, { url: part.url });
          } else {
            doc.setFont('helvetica', 'italic');
            doc.setTextColor(...accent);
            doc.text(part.text, mx, y);
          }
          mx += doc.getTextWidth(part.text);
        });
        y += 11;
      }

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.4);
      doc.setTextColor(...body);
      doc.text(descLines, marginX, y);
      y += descLines.length * 10.6 + 1.5;

      highlightSlice.forEach((bullet) => {
        const bLines = doc.splitTextToSize(`-  ${pdfText(bullet)}`, contentWidth - 10) as string[];
        ensureSpace(bLines.length * 10);
        doc.setFontSize(8.1);
        doc.setTextColor(...body);
        doc.text(bLines, marginX + 6, y);
        y += bLines.length * 10.2;
      });

      y += 6.5;
    });
  }

  // CERTIFICATIONS & ACHIEVEMENTS
  const otherItems = profile.timeline.filter((item) => item.kind !== 'Education');
  if (otherItems.length > 0) {
    drawSectionHeader('Certifications & Achievements');
    otherItems.forEach((item) => {
      const descLines = doc.splitTextToSize(pdfText(item.description), contentWidth - 10) as string[];
      ensureSpace(20 + descLines.length * 10.2);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(...ink);
      doc.text(`${pdfText(item.title)} (${pdfText(item.organization)})`, marginX, y);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(...accent);
      doc.text(pdfText(item.period), pageWidth - marginX, y, { align: 'right' });

      y += 10.8;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(...body);
      doc.text(descLines, marginX + 6, y);
      y += descLines.length * 10.2 + 5;
    });
  }

  return doc;
}

export async function downloadResumeFile(
  profile: ProfileData,
  projects: ProjectItem[],
): Promise<'pdf'> {
  try {
    const res = await fetch('/api/resume/status');
    if (res.ok) {
      const status = (await res.json()) as { available?: boolean };
      if (status.available) {
        const link = document.createElement('a');
        link.href = '/resume/Kayala_Goutam.pdf';
        link.download = 'Kayala_Goutam.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return 'pdf';
      }
    }
  } catch {
    // Generate a clean factual PDF directly in the browser when no static PDF file is hosted
  }

  const doc = await buildResumePdf(profile, projects);
  doc.save('Kayala_Goutam.pdf');
  return 'pdf';
}
