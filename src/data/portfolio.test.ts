import { describe, expect, it } from 'vitest';
import { projects } from './projects';
import { technologies } from './skills';
import { education } from './education';
import { certificates } from './certificates';
import { personalInfo, navigation, socialLinks } from './portfolio';

describe('portfolio content', () => {
  it('contains the four requested featured projects in order', () => {
    expect(projects.map(({ id }) => id)).toEqual(['bookmytix', 'fulfillment', 'talko-chat', 'delhi-metro']);
  });
  it('keeps technologies unique and typed by category', () => {
    expect(new Set(technologies.map(({ name }) => name)).size).toBe(technologies.length);
    expect(technologies.every(({ category }) => Boolean(category))).toBe(true);
  });
  it('uses current resume contact details and local resume asset', () => {
    expect(personalInfo.email).toBe('ayushdwivedi.2302@gmail.com');
    expect(personalInfo.resumePath).toBe('/assets/AyushDwivediCV.pdf');
  });
  it('retains academic and credential records and valid internal navigation targets', () => {
    expect(education).toHaveLength(3);
    expect(certificates).toHaveLength(6);
    expect(navigation.map(({ href }) => href)).toContain('#skills');
    expect(socialLinks.map(({ href }) => href)).toContain(personalInfo.github);
  });
});
