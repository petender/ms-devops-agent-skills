import { describe, it, expect } from 'vitest';
import { parseFrontmatter } from '../scripts/lib/frontmatter.mjs';

describe('catalog frontmatter', () => {
  it.each(['\n', '\r\n'])('parses skill metadata with %j line endings', (newline) => {
    const raw = [
      '---',
      'name: pipeline-skill-invoker',
      'description: "Invoke a skill from a pipeline."',
      '---',
      '',
      '# Pipeline Skill Invoker',
      '',
    ].join(newline);

    expect(parseFrontmatter(raw)).toEqual({
      data: {
        name: 'pipeline-skill-invoker',
        description: 'Invoke a skill from a pipeline.',
      },
      body: '# Pipeline Skill Invoker\n',
    });
  });

  it('parses trainer lists and exercise maps with Windows line endings', () => {
    const raw = [
      '---',
      'learningObjectives:',
      '  - "Investigate a failed run."',
      'exercises:',
      '  - title: "Inspect a fixture"',
      '    durationMinutes: 20',
      '    summary: "Explain the cause without retrying."',
      '---',
      '',
      'Demo notes.',
    ].join('\r\n');

    expect(parseFrontmatter(raw)).toEqual({
      data: {
        learningObjectives: ['Investigate a failed run.'],
        exercises: [{
          title: 'Inspect a fixture',
          durationMinutes: 20,
          summary: 'Explain the cause without retrying.',
        }],
      },
      body: 'Demo notes.',
    });
  });
});
