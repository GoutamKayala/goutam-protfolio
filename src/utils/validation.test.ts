import test from 'node:test';
import assert from 'node:assert/strict';
import {
  contactFormSchema,
  filterProjects,
  formatFactualSummary,
  isSafeUrl,
  projectCategoryEnum,
  sanitizePlainText,
} from './validation.ts';
import { PROFILE } from '../data/profile.ts';
import { PROJECTS } from '../data/projects.js';

test('isSafeUrl permits http, https, mailto and safe relative asset/resume paths only', () => {
  assert.equal(isSafeUrl('https://github.com/GoutamKayala'), true);
  assert.equal(isSafeUrl('https://www.linkedin.com/in/kayala-goutam'), true);
  assert.equal(isSafeUrl('http://localhost:3000'), true);
  assert.equal(isSafeUrl('mailto:kayalagoutam@gmail.com'), true);
  assert.equal(isSafeUrl('javascript:alert(1)'), false);
  assert.equal(isSafeUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(
    isSafeUrl('/assets/aistudio/WhatsApp_Image_2026-12-24_at_1.41.35_PM_c4f5b6a6.jpeg', true),
    true,
  );
  assert.equal(isSafeUrl('/src/assets/images/demo.jpg', true), true);
  assert.equal(isSafeUrl('/uploads/pic.png', true), true);
  assert.equal(isSafeUrl('/resume/Kayala_Goutam.pdf', true), true);
  assert.equal(isSafeUrl('/assets/../secret.json', true), false);
  assert.equal(isSafeUrl('/uploads/../secret.json', true), false);
  assert.equal(isSafeUrl('/resume/../secret.json', true), false);
});

test('contactFormSchema validates required inputs, honeypot field, and rejects bad email', () => {
  const valid = contactFormSchema.safeParse({
    name: 'Recruiter',
    email: 'recruiter@example.com',
    subject: 'Full-Stack Opportunity',
    message: 'Reaching out after reviewing ParkSmart, CivicConnect, and BuildConnect.',
  });
  assert.equal(valid.success, true);
  if (valid.success) {
    assert.equal(valid.data.website, '');
  }

  const badEmail = contactFormSchema.safeParse({
    name: 'Recruiter',
    email: 'not-an-email',
    subject: 'Hello',
    message: 'Interested in collaborating on a MERN project.',
  });
  assert.equal(badEmail.success, false);
});

test('projectCategoryEnum accepts expected categories only', () => {
  assert.equal(projectCategoryEnum.safeParse('Full Stack').success, true);
  assert.equal(projectCategoryEnum.safeParse('AI Integration').success, true);
  assert.equal(projectCategoryEnum.safeParse('Android Applications').success, true);
  assert.equal(projectCategoryEnum.safeParse('Real-Time').success, false);
});

test('filterProjects returns ParkSmart, CivicConnect, and BuildConnect accurately', () => {
  const all = filterProjects(PROJECTS, 'All Projects');
  assert.equal(all.length, 3);
  assert.ok(all.some((p) => p.shortTitle === 'ParkSmart'));
  assert.ok(all.some((p) => p.shortTitle === 'CivicConnect'));
  assert.ok(all.some((p) => p.shortTitle === 'BuildConnect'));

  const fullStack = filterProjects(PROJECTS, 'Full Stack');
  assert.equal(fullStack.length, 2);
  assert.ok(fullStack.every((p) => p.category === 'Full Stack'));

  const android = filterProjects(PROJECTS, 'Android Applications');
  assert.equal(android.length, 1);
  assert.equal(android[0]?.shortTitle, 'CivicConnect');
  assert.equal(android[0]?.liveUrl, '');
  assert.equal(android[0]?.githubUrl, '');

  const ai = filterProjects(PROJECTS, 'AI Integration');
  assert.equal(ai.length, 0);
});

test('PROJECTS keeps only verified links and stacks', () => {
  const parksmart = PROJECTS.find((p) => p.shortTitle === 'ParkSmart');
  const civic = PROJECTS.find((p) => p.shortTitle === 'CivicConnect');
  const build = PROJECTS.find((p) => p.shortTitle === 'BuildConnect');

  assert.equal(parksmart?.githubUrl, 'https://github.com/GoutamKayala/ParkSmart');
  assert.equal(parksmart?.liveUrl, '');
  assert.equal(civic?.githubUrl, '');
  assert.equal(civic?.liveUrl, '');
  assert.equal(civic?.availabilityNote, 'No public live demo link available.');
  assert.equal(build?.liveUrl, 'https://buildconnect-app-fy9q.onrender.com');
  assert.equal(build?.githubUrl, '');
  assert.deepEqual(build?.techStack, []);
});

test('sanitizePlainText removes control characters', () => {
  assert.equal(sanitizePlainText('  Hello\u0007 World\n'), 'Hello World');
});

test('formatFactualSummary includes updated profile facts and excludes removed projects', () => {
  const text = formatFactualSummary(PROFILE, PROJECTS);
  assert.ok(text.includes('KAYALA GOUTAM'));
  assert.ok(text.includes('https://github.com/GoutamKayala'));
  assert.ok(text.includes('https://www.linkedin.com/in/kayala-goutam'));
  assert.ok(text.includes('8.75/10'));
  assert.ok(text.includes('92.31%'));
  assert.ok(text.includes('2028'));
  assert.ok(text.includes('250+'));
  assert.equal(text.includes('2027'), false);
  assert.equal(text.includes('150+'), false);
  assert.ok(text.includes('ParkSmart'));
  assert.ok(text.includes('CivicConnect'));
  assert.ok(text.includes('BuildConnect'));
  assert.equal(text.toLowerCase().includes('warpulse'), false);
  assert.equal(text.toLowerCase().includes('alex mercer'), false);
});
