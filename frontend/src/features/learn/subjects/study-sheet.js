import { GUIDES } from './data/guides.js'

export function studySheet(subject, resources) {
  const guide = GUIDES[subject.key]
  return [
    '# ' + subject.label,
    '## ' + guide.title,
    guide.concept,
    '## Worked example',
    guide.example,
    '## Self-check',
    guide.question,
    '## Answer',
    guide.answer,
    '## Further study',
    resources.map(item => '- [' + item.title + '](' + item.url + ') — ' + item.provider + ' · ' + item.access).join('\n'),
    'AiO World',
  ].join('\n\n')
}
