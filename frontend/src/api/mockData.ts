import type {
  Assessment,
  MistakeCategorySummary,
  PracticeMode,
  TranscriptWord,
  UserSettings,
  WordStatus,
} from '../types/assessment'

/**
 * Helper to build word-level transcript arrays cleanly with realistic timestamps.
 */
function buildTranscript(
  sentence: string,
  startOffset = 0.4,
  overrides: Record<string, { status: WordStatus; feedback?: string; tip?: string }> = {},
): TranscriptWord[] {
  const tokens = sentence.split(/\s+/).filter(Boolean)
  let t = startOffset
  return tokens.map((word) => {
    const cleanKey = word.toLowerCase().replace(/[^a-z']/g, '')
    const duration = Math.max(0.16, Math.min(0.58, cleanKey.length * 0.068))
    const start = Number(t.toFixed(2))
    const end = Number((t + duration).toFixed(2))
    t += duration + (word.endsWith('.') || word.endsWith(',') ? 0.24 : 0.06)

    const match = overrides[cleanKey]
    if (match) {
      return {
        word,
        start,
        end,
        status: match.status,
        feedback: match.feedback,
        tip: match.tip,
      }
    }
    return { word, start, end, status: 'good' }
  })
}

export const MOCK_ASSESSMENTS: Assessment[] = [
  {
    id: 1,
    created_at: '2026-12-21T10:00:00Z',
    question: 'Do you think social media has made people more connected or more isolated?',
    duration_seconds: 62,
    scores: {
      overall: 71,
      fluency: 68,
      vocabulary: 74,
      grammar: 66,
      pronunciation: 77,
    },
    explanations: {
      fluency: [
        {
          signal: 'Speaking pace',
          value: '118 wpm',
          verdict: 'good',
          detail: 'Comfortable conversational range is 110–160 words/min.',
          confidence: 'high',
        },
        {
          signal: 'Long pauses (>1.2s)',
          value: '4 pauses',
          verdict: 'warning',
          detail: 'Two pauses happened before stating counter-arguments.',
          confidence: 'high',
        },
        {
          signal: 'Filler words',
          value: '7 (um ×4, like ×3)',
          verdict: 'needs_work',
          detail: 'Replacing fillers with a brief silent breath improves authority.',
          confidence: 'high',
        },
        {
          signal: 'Idea cohesion',
          value: '3 linkers used',
          verdict: 'good',
          detail: 'Clear progression using "however", "for example", and "overall".',
          confidence: 'medium',
        },
      ],
      vocabulary: [
        {
          signal: 'Vocabulary variety',
          value: '0.61 TTR',
          verdict: 'good',
          detail: 'Type-token ratio above 0.58 shows healthy lexical range.',
          confidence: 'high',
        },
        {
          signal: 'Topic-specific terms',
          value: '6 precise words',
          verdict: 'good',
          detail: 'Used "isolation", "meaningful", "algorithms", and "reconnect".',
          confidence: 'high',
        },
        {
          signal: 'Repeated adjectives',
          value: '"good" ×3',
          verdict: 'warning',
          detail: 'Try alternatives like "beneficial", "genuine", or "supportive".',
          confidence: 'medium',
        },
      ],
      grammar: [
        {
          signal: 'Sentence accuracy',
          value: '72% error-free',
          verdict: 'warning',
          detail: '3 noticeable errors across 11 spoken clauses.',
          confidence: 'medium',
        },
        {
          signal: 'Preposition control',
          value: '1 error',
          verdict: 'needs_work',
          detail: 'Said "interested to learning" instead of "interested in learning".',
          confidence: 'high',
        },
        {
          signal: 'Complex clauses',
          value: '4 relative/if clauses',
          verdict: 'good',
          detail: 'Good mix of compound and conditional sentence patterns.',
          confidence: 'high',
        },
      ],
      pronunciation: [
        {
          signal: 'Intelligibility index',
          value: '84%',
          verdict: 'good',
          detail: 'Listeners can follow nearly every phrase without replaying.',
          confidence: 'high',
        },
        {
          signal: 'Word stress clarity',
          value: '2 slipped syllables',
          verdict: 'warning',
          detail: 'Stress shifted slightly on "isolated" and "specifically".',
          confidence: 'medium',
        },
        {
          signal: 'Vowel & consonant distinction',
          value: '1 unclear cluster',
          verdict: 'warning',
          detail: 'Final consonant in "connected" blended into the next word.',
          confidence: 'medium',
        },
      ],
    },
    metrics: {
      wpm: 118,
      pause_count: 4,
      filler_count: 7,
      type_token_ratio: 0.61,
    },
    transcript_words: buildTranscript(
      'I believe social media has made people both more connected and, um, slightly more isolated at the same time. For example, I am really interested to learning from international communities online, and it helps me reconnect with friends abroad. However, like, when algorithms keep pushing endless feeds, people sometimes forget how to build meaningful face-to-face conversations. Specifically, many young adults feel pressure to look happy even when they are struggling. Overall, I think the platform is a good tool, if we stay mindful about how often we rely on it.',
      0.4,
      {
        um: {
          status: 'unclear',
          feedback: 'Filler word detected during idea transition.',
          tip: 'Pause silently for half a second instead of saying "um".',
        },
        like: {
          status: 'unclear',
          feedback: 'Filler word interrupted the opening clause.',
          tip: 'Try starting directly with "when algorithms..." for cleaner flow.',
        },
        to: {
          status: 'unclear',
          feedback: 'Preposition pairing issue: "interested to learning".',
          tip: 'Use "interested in + -ing" ("interested in learning").',
        },
        isolated: {
          status: 'mispronounced',
          feedback: 'Stress landed on the second syllable ("i-SO-la-ted").',
          tip: 'Place main stress on the first syllable: EYE-suh-lay-tid.',
        },
        specifically: {
          status: 'mispronounced',
          feedback: 'Middle syllable "-ci-" sounded compressed.',
          tip: 'Slow down slightly to articulate all five beats: spuh-SIF-ik-lee.',
        },
        algorithms: {
          status: 'unclear',
          feedback: 'Soft "th" sound blended toward "d".',
          tip: 'Keep the tongue lightly between the teeth for the voiced "th".',
        },
        connected: {
          status: 'unclear',
          feedback: 'Final "-ed" syllable dropped slightly before "and".',
          tip: 'Tap the ending "-tid" lightly so past participle stays crisp.',
        },
        meaningful: {
          status: 'good',
          feedback: 'Clear vowel length and confident syllable stress.',
        },
      },
    ),
    grammar_mistakes: [
      {
        original: 'interested to learning',
        correction: 'interested in learning',
        category: 'Preposition',
        explanation: 'The adjective "interested" is followed by "in" before a gerund (-ing form).',
        context: 'I am really interested to learning from international communities online.',
      },
      {
        original: 'the platform is a good tool',
        correction: 'these platforms are useful tools',
        category: 'Agreement',
        explanation: 'Match plural subjects ("platforms") consistently when generalizing about social media.',
        context: 'Overall, I think the platform is a good tool, if we stay mindful.',
      },
      {
        original: 'when algorithms keep pushing endless feeds, people sometimes forget',
        correction: 'when algorithms keep pushing endless feeds, people often forget to make time for',
        category: 'Article',
        explanation: 'Adding a clear infinitive complement tightens the clause and avoids ambiguity.',
        context: 'people sometimes forget how to build meaningful face-to-face conversations.',
      },
    ],
    next_practice: [
      'Prepositions after adjectives (interested in, good at, worried about)',
      'Replace filler words ("um", "like") with 0.5-second silent pauses',
      'Primary word stress drill on 4-syllable words (isolated, specifically)',
    ],
  },
  {
    id: 2,
    created_at: '2026-12-19T18:20:00Z',
    question: 'Tell me about a time you solved a difficult problem at work or school.',
    duration_seconds: 88,
    scores: {
      overall: 69,
      fluency: 66,
      vocabulary: 72,
      grammar: 64,
      pronunciation: 74,
    },
    explanations: {
      fluency: [
        { signal: 'Speaking pace', value: '124 wpm', verdict: 'good', detail: 'Natural storytelling tempo.', confidence: 'high' },
        { signal: 'Long pauses (>1.2s)', value: '5 pauses', verdict: 'warning', detail: 'Hesitated while explaining the technical fix.', confidence: 'high' },
        { signal: 'Filler words', value: '8 (uh ×5, basically ×3)', verdict: 'needs_work', detail: 'Slightly reduced from earlier interview drills.', confidence: 'high' },
      ],
      vocabulary: [
        { signal: 'Vocabulary variety', value: '0.59 TTR', verdict: 'good', detail: 'Strong action verbs like "diagnosed", "streamlined".', confidence: 'high' },
        { signal: 'STAR structure markers', value: '3/4 clear', verdict: 'good', detail: 'Result section could quantify impact better.', confidence: 'medium' },
      ],
      grammar: [
        { signal: 'Past tense consistency', value: '2 shifts', verdict: 'needs_work', detail: 'Switched from past simple to present while describing the outcome.', confidence: 'high' },
        { signal: 'Article usage', value: '1 omitted "the"', verdict: 'warning', detail: 'Omitted "the" before specific project deadline.', confidence: 'medium' },
      ],
      pronunciation: [
        { signal: 'Intelligibility index', value: '82%', verdict: 'good', detail: 'Confident ending intonation on key points.', confidence: 'high' },
        { signal: 'Past -ed endings', value: '2 softened', verdict: 'warning', detail: '"Fixed" and "worked" endings were barely audible.', confidence: 'medium' },
      ],
    },
    metrics: { wpm: 124, pause_count: 5, filler_count: 8, type_token_ratio: 0.59 },
    transcript_words: buildTranscript(
      'Last semester our team missed a major deadline because the deployment script kept failing. I stayed late and basically review the logs line by line. Eventually I found a configuration mismatch that caused timeout error on production servers. After I fixed it, the team ships the project two days ahead of the revised schedule.',
      0.3,
      {
        basically: { status: 'unclear', feedback: 'Repeated filler phrase.', tip: 'Remove "basically" to sound more decisive in interviews.' },
        review: { status: 'unclear', feedback: 'Tense mismatch: expected past simple "reviewed".', tip: 'Pronounce the "-ed" ending as /d/ in "reviewed".' },
        timeout: { status: 'good', feedback: 'Clear compound noun stress.' },
        fixed: { status: 'mispronounced', feedback: 'Final /t/ consonant was dropped.', tip: 'Say "fikst" clearly so past tense registers.' },
        ships: { status: 'unclear', feedback: 'Tense slipped to present simple.', tip: 'Keep narrative verbs in past simple: "shipped".' },
      },
    ),
    grammar_mistakes: [
      {
        original: 'I stayed late and basically review the logs',
        correction: 'I stayed late and reviewed the logs',
        category: 'Tense',
        explanation: 'Keep coordinated actions describing a past event in the same past tense.',
      },
      {
        original: 'caused timeout error',
        correction: 'caused a timeout error',
        category: 'Article',
        explanation: 'Singular countable nouns like "error" require an article ("a" or "the").',
      },
      {
        original: 'the team ships the project',
        correction: 'the team shipped the project',
        category: 'Tense',
        explanation: 'Use past simple when recounting a completed result in an interview story.',
      },
    ],
    next_practice: ['Past simple consistency in STAR stories', 'Clear -ed ending pronunciation (/t/, /d/, /ɪd/)', 'Eliminate "basically" as a sentence starter'],
  },
  {
    id: 3,
    created_at: '2026-12-16T09:15:00Z',
    question: 'Describe a city you would like to visit in the future and explain why.',
    duration_seconds: 74,
    scores: { overall: 68, fluency: 67, vocabulary: 70, grammar: 65, pronunciation: 72 },
    explanations: {
      fluency: [
        { signal: 'Speaking pace', value: '116 wpm', verdict: 'good', detail: 'Even pace with pleasant pauses between ideas.', confidence: 'high' },
        { signal: 'Filler words', value: '6 fillers', verdict: 'warning', detail: 'Mostly "you know" when searching for descriptive adjectives.', confidence: 'high' },
      ],
      vocabulary: [
        { signal: 'Vocabulary variety', value: '0.57 TTR', verdict: 'good', detail: 'Used "architecture", "tranquil", "culinary".', confidence: 'high' },
        { signal: 'Collocation naturalness', value: '1 awkward pair', verdict: 'warning', detail: '"Heavy traffic jam" can simply be "heavy traffic".', confidence: 'medium' },
      ],
      grammar: [
        { signal: 'Prepositions of place', value: '2 errors', verdict: 'needs_work', detail: 'Used "arrive to Kyoto" instead of "arrive in Kyoto".', confidence: 'high' },
      ],
      pronunciation: [
        { signal: 'Intelligibility index', value: '80%', verdict: 'good', detail: 'Very easy to follow overall.', confidence: 'high' },
        { signal: 'Rhythm & intonation', value: 'Moderate variety', verdict: 'warning', detail: 'Add slightly more pitch rise on enthusiastic adjectives.', confidence: 'medium' },
      ],
    },
    metrics: { wpm: 116, pause_count: 5, filler_count: 6, type_token_ratio: 0.57 },
    transcript_words: buildTranscript(
      'I have always dreamed to arrive to Kyoto during the autumn season. The blend of historic temples and tranquil gardens looks truly breathtaking in photos. I also appreciate Japanese culinary culture and would love walking around the traditional streets.',
      0.35,
      {
        to: { status: 'unclear', feedback: 'Use "in" after "arrive" for cities and countries.' },
        breathtaking: { status: 'mispronounced', feedback: '"th" sound was soft.', tip: 'Break it cleanly: BRETH-tay-king.' },
        culinary: { status: 'unclear', feedback: 'First vowel shortened slightly.', tip: 'Pronounce as KUL-ih-neh-ree or KYOO-lih-neh-ree.' },
      },
    ),
    grammar_mistakes: [
      {
        original: 'arrive to Kyoto',
        correction: 'arrive in Kyoto',
        category: 'Preposition',
        explanation: 'Use "arrive in" for cities and countries, and "arrive at" for buildings.',
      },
      {
        original: 'dreamed to arrive',
        correction: 'dreamed of visiting',
        category: 'Preposition',
        explanation: '"Dream of/about" pairs with a gerund (-ing form).',
      },
    ],
    next_practice: ['Prepositions after "arrive" and "dream"', 'Intonation lift for descriptive adjectives', 'Use more vivid travel collocations'],
  },
  {
    id: 4,
    created_at: '2026-12-13T16:40:00Z',
    question: 'Should governments invest more in public transportation than in highways?',
    duration_seconds: 95,
    scores: { overall: 66, fluency: 63, vocabulary: 69, grammar: 62, pronunciation: 70 },
    explanations: {
      fluency: [
        { signal: 'Speaking pace', value: '112 wpm', verdict: 'good', detail: 'Careful, measured pace.', confidence: 'high' },
        { signal: 'Long pauses (>1.2s)', value: '6 pauses', verdict: 'needs_work', detail: 'Mid-sentence pauses occurred while recalling statistics terms.', confidence: 'high' },
      ],
      vocabulary: [
        { signal: 'Vocabulary variety', value: '0.56 TTR', verdict: 'good', detail: 'Strong policy vocabulary: "emissions", "congestion".', confidence: 'high' },
      ],
      grammar: [
        { signal: 'Subject-verb agreement', value: '2 errors', verdict: 'needs_work', detail: 'Missed third-person "-s" twice with singular subjects.', confidence: 'high' },
      ],
      pronunciation: [
        { signal: 'Intelligibility index', value: '79%', verdict: 'good', detail: 'Clear overall with slight hesitation on multi-syllable words.', confidence: 'medium' },
      ],
    },
    metrics: { wpm: 112, pause_count: 6, filler_count: 9, type_token_ratio: 0.56 },
    transcript_words: buildTranscript(
      'In my opinion, public transit reduce carbon emissions much faster than expanding highways. When a city invest in reliable trains, commuters leave their cars at home and congestion decreases naturally.',
      0.4,
      {
        reduce: { status: 'unclear', feedback: 'Missing third-person "-s": "reduces".' },
        invest: { status: 'unclear', feedback: 'Missing third-person "-s": "invests".' },
        congestion: { status: 'mispronounced', feedback: 'Middle consonant softened.', tip: 'Stress the second beat: kun-JES-chun.' },
      },
    ),
    grammar_mistakes: [
      {
        original: 'public transit reduce',
        correction: 'public transit reduces',
        category: 'Agreement',
        explanation: 'Singular uncountable subjects take verbs ending in "-s" in the present simple.',
      },
      {
        original: 'a city invest',
        correction: 'a city invests',
        category: 'Agreement',
        explanation: '"A city" is singular, so the verb needs the "-s" inflection.',
      },
    ],
    next_practice: ['Third-person singular verb agreement', 'Link clauses smoothly with "therefore" and "whereas"', 'Stress on policy terms ("congestion", "infrastructure")'],
  },
  {
    id: 5,
    created_at: '2026-12-10T11:10:00Z',
    question: 'What is one daily habit that has significantly improved your productivity?',
    duration_seconds: 58,
    scores: { overall: 64, fluency: 64, vocabulary: 66, grammar: 60, pronunciation: 68 },
    explanations: {
      fluency: [
        { signal: 'Speaking pace', value: '129 wpm', verdict: 'good', detail: 'Energetic and confident pace.', confidence: 'high' },
        { signal: 'Filler words', value: '8 fillers', verdict: 'needs_work', detail: 'Frequent "um" right after conjunctions.', confidence: 'high' },
      ],
      vocabulary: [
        { signal: 'Vocabulary variety', value: '0.54 TTR', verdict: 'warning', detail: 'Slightly repetitive use of "focus" and "time".', confidence: 'medium' },
      ],
      grammar: [
        { signal: 'Article accuracy', value: '2 errors', verdict: 'needs_work', detail: 'Mixed up "a" and "the" on first mention.', confidence: 'high' },
      ],
      pronunciation: [
        { signal: 'Intelligibility index', value: '77%', verdict: 'good', detail: 'Minor rushing at the ends of long sentences.', confidence: 'medium' },
      ],
    },
    metrics: { wpm: 129, pause_count: 5, filler_count: 8, type_token_ratio: 0.54 },
    transcript_words: buildTranscript(
      'Writing down three priorities in the morning completely changed my routine. Before I open email, I spend first hour on deep work without checking phone.',
      0.3,
      {
        first: { status: 'unclear', feedback: 'Add "the" before ordinal numbers: "the first hour".' },
        priorities: { status: 'mispronounced', feedback: 'Vowel shift in second syllable.', tip: 'Say pry-OR-ih-teez with clear stress on OR.' },
      },
    ),
    grammar_mistakes: [
      {
        original: 'spend first hour',
        correction: 'spend the first hour',
        category: 'Article',
        explanation: 'Use "the" before ordinal numbers like "first", "second", and "last".',
      },
      {
        original: 'without checking phone',
        correction: 'without checking my phone',
        category: 'Article',
        explanation: 'Singular countable nouns need a determiner such as "my" or "the".',
      },
    ],
    next_practice: ['Articles with ordinal numbers', 'Slow down at sentence endings', 'Expand synonyms for "productivity"'],
  },
  {
    id: 6,
    created_at: '2026-12-07T19:05:00Z',
    question: 'Do you prefer working remotely or in an office? Explain your reasons.',
    duration_seconds: 82,
    scores: { overall: 62, fluency: 60, vocabulary: 65, grammar: 59, pronunciation: 66 },
    explanations: {
      fluency: [
        { signal: 'Speaking pace', value: '108 wpm', verdict: 'warning', detail: 'Just below the 110–160 comfortable range.', confidence: 'high' },
        { signal: 'Long pauses (>1.2s)', value: '7 pauses', verdict: 'needs_work', detail: 'Took time phrasing the second advantage.', confidence: 'high' },
      ],
      vocabulary: [
        { signal: 'Vocabulary variety', value: '0.53 TTR', verdict: 'warning', detail: 'Good clarity; add more nuanced trade-off language.', confidence: 'medium' },
      ],
      grammar: [
        { signal: 'Preposition usage', value: '2 errors', verdict: 'needs_work', detail: 'Used "depend of" instead of "depend on".', confidence: 'high' },
      ],
      pronunciation: [
        { signal: 'Intelligibility index', value: '75%', verdict: 'warning', detail: 'Mostly clear, watch vowel length in "quiet" vs "quite".', confidence: 'medium' },
      ],
    },
    metrics: { wpm: 108, pause_count: 7, filler_count: 10, type_token_ratio: 0.53 },
    transcript_words: buildTranscript(
      'Actually it depend of the type of project. When I need deep concentration, home is much more quiet, but brainstorming in person is still faster.',
      0.35,
      {
        of: { status: 'unclear', feedback: 'Say "depend on" instead of "depend of".' },
        quiet: { status: 'mispronounced', feedback: 'Sounded close to "quite" (1 syllable).', tip: 'Pronounce two syllables clearly: KWY-ut.' },
      },
    ),
    grammar_mistakes: [
      {
        original: 'it depend of',
        correction: 'it depends on',
        category: 'Preposition',
        explanation: '"Depend" always pairs with "on", and singular "it" requires "-s".',
      },
      {
        original: 'much more quiet',
        correction: 'much quieter',
        category: 'Word Form',
        explanation: 'Prefer the natural comparative "quieter" for two-syllable adjectives ending gently.',
      },
    ],
    next_practice: ['Dependent prepositions ("depend on", "rely on")', 'Two-syllable distinction: quiet vs quite', 'Build a faster speaking rhythm (115+ wpm)'],
  },
  {
    id: 7,
    created_at: '2026-12-04T08:45:00Z',
    question: 'Describe a book or article that changed how you think about a topic.',
    duration_seconds: 69,
    scores: { overall: 60, fluency: 58, vocabulary: 63, grammar: 56, pronunciation: 64 },
    explanations: {
      fluency: [
        { signal: 'Speaking pace', value: '104 wpm', verdict: 'warning', detail: 'Slightly hesitant when summarizing key chapters.', confidence: 'high' },
      ],
      vocabulary: [
        { signal: 'Vocabulary variety', value: '0.51 TTR', verdict: 'warning', detail: 'Clear message with room for stronger abstract nouns.', confidence: 'medium' },
      ],
      grammar: [
        { signal: 'Verb tenses', value: '3 errors', verdict: 'needs_work', detail: 'Mixed present and past when explaining the author’s thesis.', confidence: 'high' },
      ],
      pronunciation: [
        { signal: 'Intelligibility index', value: '74%', verdict: 'warning', detail: 'Clear key nouns; soften flat intonation.', confidence: 'low' },
      ],
    },
    metrics: { wpm: 104, pause_count: 8, filler_count: 11, type_token_ratio: 0.51 },
    transcript_words: buildTranscript(
      'Two years ago I read a book about habits and it teach me how small changes compound. The author explain that systems matter more than goals.',
      0.4,
      {
        teach: { status: 'unclear', feedback: 'Past tense irregular form needed: "taught".' },
        author: { status: 'mispronounced', feedback: '"th" sounded hard.', tip: 'Keep air flowing gently over the tongue: AW-ther.' },
      },
    ),
    grammar_mistakes: [
      {
        original: 'it teach me',
        correction: 'it taught me',
        category: 'Tense',
        explanation: 'Use irregular past form "taught" for completed past events.',
      },
      {
        original: 'The author explain',
        correction: 'The author explains',
        category: 'Agreement',
        explanation: 'Third-person singular subject needs "-s" in the present simple.',
      },
    ],
    next_practice: ['Irregular past tense verbs (teach → taught)', 'Third-person "-s" habit drill', 'Brief note-taking during prep timer'],
  },
  {
    id: 8,
    created_at: '2026-12-01T14:30:00Z',
    question: 'Why do you think learning a second language is valuable in today’s world?',
    duration_seconds: 56,
    scores: { overall: 58, fluency: 55, vocabulary: 61, grammar: 54, pronunciation: 62 },
    explanations: {
      fluency: [
        { signal: 'Speaking pace', value: '101 wpm', verdict: 'warning', detail: 'Frequent resets when forming longer clauses.', confidence: 'high' },
      ],
      vocabulary: [
        { signal: 'Vocabulary variety', value: '0.49 TTR', verdict: 'warning', detail: 'Try replacing "important" with "essential" or "transformative".', confidence: 'high' },
      ],
      grammar: [
        { signal: 'Prepositions', value: '2 errors', verdict: 'needs_work', detail: 'Confused "in" vs "for" with abstract nouns.', confidence: 'high' },
      ],
      pronunciation: [
        { signal: 'Intelligibility index', value: '71%', verdict: 'warning', detail: 'A few consonant clusters needed clearer separation.', confidence: 'medium' },
      ],
    },
    metrics: { wpm: 101, pause_count: 9, filler_count: 12, type_token_ratio: 0.49 },
    transcript_words: buildTranscript(
      'Learning another language is very good for understanding different cultures. It also helps people to communicate in global workplace and makes travel easier.',
      0.4,
      {
        workplace: { status: 'unclear', feedback: 'Missing article: "in a global workplace".' },
        cultures: { status: 'mispronounced', feedback: 'Final plural "-s" was quiet.', tip: 'Release the ending "-z" sound lightly.' },
      },
    ),
    grammar_mistakes: [
      {
        original: 'in global workplace',
        correction: 'in a global workplace',
        category: 'Article',
        explanation: 'Add the indefinite article "a" before a singular countable noun phrase.',
      },
    ],
    next_practice: ['Article checks before noun phrases', 'Replace generic adjectives ("good", "important")', 'Clear plural endings'],
  },
  {
    id: 9,
    created_at: '2026-11-28T17:10:00Z',
    question: 'Introduce yourself and share what kind of projects excite you the most.',
    duration_seconds: 52,
    scores: { overall: 56, fluency: 52, vocabulary: 58, grammar: 53, pronunciation: 61 },
    explanations: {
      fluency: [
        { signal: 'Speaking pace', value: '96 wpm', verdict: 'needs_work', detail: 'Noticeable hesitation throughout the introduction.', confidence: 'high' },
        { signal: 'Filler words', value: '14 fillers', verdict: 'needs_work', detail: 'High filler count early in the response.', confidence: 'high' },
      ],
      vocabulary: [
        { signal: 'Vocabulary variety', value: '0.47 TTR', verdict: 'warning', detail: 'Solid basic words; aim for more domain-specific phrasing.', confidence: 'high' },
      ],
      grammar: [
        { signal: 'Prepositions & agreement', value: '3 errors', verdict: 'needs_work', detail: 'Early-session nervousness caused preposition slips.', confidence: 'medium' },
      ],
      pronunciation: [
        { signal: 'Intelligibility index', value: '69%', verdict: 'warning', detail: 'Voice trailed off quietly on final words.', confidence: 'medium' },
      ],
    },
    metrics: { wpm: 96, pause_count: 10, filler_count: 14, type_token_ratio: 0.47 },
    transcript_words: buildTranscript(
      'Hi, um, I am very excited about to build web products. Usually I am responsible of frontend features and I enjoy to collaborate with designers.',
      0.45,
      {
        um: { status: 'unclear', feedback: 'Opening filler word.' },
        of: { status: 'unclear', feedback: 'Use "responsible for" instead of "responsible of".' },
        collaborate: { status: 'mispronounced', feedback: 'Stress shifted to first syllable.', tip: 'Stress the second syllable: kuh-LAB-uh-rayt.' },
      },
    ),
    grammar_mistakes: [
      {
        original: 'excited about to build',
        correction: 'excited about building',
        category: 'Preposition',
        explanation: 'After a preposition ("about"), use the gerund (-ing form) instead of "to + verb".',
      },
      {
        original: 'responsible of frontend',
        correction: 'responsible for frontend',
        category: 'Preposition',
        explanation: 'The correct adjective-preposition pairing is "responsible for".',
      },
    ],
    next_practice: ['Gerunds after prepositions (excited about building)', 'Practice a crisp 45-second intro', 'Maintain steady volume to end of sentence'],
  },
]

export const PRACTICE_MODES: PracticeMode[] = [
  {
    id: 'ielts',
    title: 'IELTS Practice',
    description: 'Part 2 & 3 opinion prompts with prep timer, structure cues, and IELTS-inspired criteria.',
    difficulty: 'Intermediate',
    estimatedMinutes: 4,
    badge: 'Most Popular',
    questions: [
      'Do you think social media has made people more connected or more isolated?',
      'Should governments invest more in public transportation than in highways?',
      'Describe a city you would like to visit in the future and explain why.',
    ],
  },
  {
    id: 'interview',
    title: 'Interview Practice',
    description: 'Behavioral STAR questions and technical explanations evaluated on clarity, confidence, and conciseness.',
    difficulty: 'Advanced',
    estimatedMinutes: 5,
    badge: 'Career Focus',
    questions: [
      'Tell me about a time you solved a difficult problem at work or school.',
      'Describe a disagreement with a teammate and how you resolved it.',
      'Introduce yourself and share what kind of projects excite you the most.',
    ],
  },
  {
    id: 'daily',
    title: 'Daily Speaking',
    description: 'Low-pressure everyday prompts to build flow, cut filler words, and grow your streak in 3 minutes.',
    difficulty: 'Beginner',
    estimatedMinutes: 3,
    badge: 'Quick Warmup',
    questions: [
      'What is one daily habit that has significantly improved your productivity?',
      'Do you prefer working remotely or in an office? Explain your reasons.',
      'What skill would you love to learn this year if you had extra free time?',
    ],
  },
  {
    id: 'pronunciation',
    title: 'Pronunciation',
    description: 'Targeted intelligibility drills focusing on stress patterns, consonant clusters, and smooth linking.',
    difficulty: 'Intermediate',
    estimatedMinutes: 3,
    badge: 'Accent Fair',
    questions: [
      'Explain a complex hobby or concept using clear stress on multi-syllable words like "specifically" and "isolated".',
      'Read and expand on: "Comfortable schedules help international teams collaborate effectively."',
      'Describe your morning routine while emphasizing crisp -ed and plural endings.',
    ],
  },
]

export const MOCK_MISTAKES: MistakeCategorySummary[] = [
  {
    category: 'Preposition',
    count: 8,
    trend: 'worsening',
    delta: 2,
    summary: 'Adjective + preposition pairings ("interested in", "responsible for") and "arrive in/at".',
    examples: [
      { original: 'interested to learning', correction: 'interested in learning', sessionId: 1, date: 'Dec 21' },
      { original: 'arrive to Kyoto', correction: 'arrive in Kyoto', sessionId: 3, date: 'Dec 16' },
      { original: 'it depend of', correction: 'it depends on', sessionId: 6, date: 'Dec 7' },
      { original: 'responsible of frontend', correction: 'responsible for frontend', sessionId: 9, date: 'Nov 28' },
    ],
    exercises: [
      {
        prompt: 'She is deeply interested ___ learning acoustic phonetics.',
        answer: 'in',
        options: ['in', 'to', 'on', 'for'],
        hint: 'Adjective "interested" always pairs with this preposition before an -ing verb.',
      },
      {
        prompt: 'Our flight will arrive ___ Tokyo early tomorrow morning.',
        answer: 'in',
        options: ['to', 'in', 'on', 'by'],
        hint: 'Use this preposition for cities and countries.',
      },
      {
        prompt: 'Success on the exam depends ___ consistent daily practice.',
        answer: 'on',
        options: ['of', 'from', 'on', 'at'],
        hint: '"Depend" takes the same preposition as "rely".',
      },
    ],
  },
  {
    category: 'Tense',
    count: 6,
    trend: 'improving',
    delta: -2,
    summary: 'Shifting back to present simple mid-story when recounting past experiences.',
    examples: [
      { original: 'the team ships the project', correction: 'the team shipped the project', sessionId: 2, date: 'Dec 19' },
      { original: 'it teach me', correction: 'it taught me', sessionId: 7, date: 'Dec 4' },
    ],
    exercises: [
      {
        prompt: 'After I fixed the bug, our team ___ the update two days early.',
        answer: 'shipped',
        options: ['ship', 'ships', 'shipped', 'shipping'],
        hint: 'Keep both clauses in the completed past tense.',
      },
      {
        prompt: 'That book ___ me how small daily habits compound over time.',
        answer: 'taught',
        options: ['teach', 'teached', 'taught', 'teaches'],
        hint: 'Watch for the irregular past form of "teach".',
      },
    ],
  },
  {
    category: 'Article',
    count: 5,
    trend: 'steady',
    delta: 0,
    summary: 'Dropping "a" or "the" before singular countable nouns and ordinal numbers.',
    examples: [
      { original: 'caused timeout error', correction: 'caused a timeout error', sessionId: 2, date: 'Dec 19' },
      { original: 'spend first hour', correction: 'spend the first hour', sessionId: 5, date: 'Dec 10' },
      { original: 'in global workplace', correction: 'in a global workplace', sessionId: 8, date: 'Dec 1' },
    ],
    exercises: [
      {
        prompt: 'I dedicate ___ first hour of my morning to uninterrupted reading.',
        answer: 'the',
        options: ['a', 'an', 'the', '(no article)'],
        hint: 'Ordinal numbers ("first", "second", "last") usually take the definite article.',
      },
      {
        prompt: 'A small typo caused ___ unexpected timeout error in staging.',
        answer: 'an',
        options: ['a', 'an', 'the', '(no article)'],
        hint: '"Unexpected" starts with a vowel sound.',
      },
    ],
  },
  {
    category: 'Agreement',
    count: 4,
    trend: 'improving',
    delta: -1,
    summary: 'Forgetting third-person singular "-s" on verbs with singular subjects.',
    examples: [
      { original: 'public transit reduce', correction: 'public transit reduces', sessionId: 4, date: 'Dec 13' },
      { original: 'a city invest', correction: 'a city invests', sessionId: 4, date: 'Dec 13' },
      { original: 'The author explain', correction: 'The author explains', sessionId: 7, date: 'Dec 4' },
    ],
    exercises: [
      {
        prompt: 'When a city ___ in reliable rail, traffic drops noticeably.',
        answer: 'invests',
        options: ['invest', 'invests', 'investing', 'invested'],
        hint: '"A city" is third-person singular.',
      },
      {
        prompt: 'Each clear example ___ your listener follow the main argument.',
        answer: 'helps',
        options: ['help', 'helps', 'helped', 'helping'],
        hint: '"Each" always takes a singular verb.',
      },
    ],
  },
  {
    category: 'Word Form',
    count: 2,
    trend: 'improving',
    delta: -1,
    summary: 'Using "more + short adjective" instead of natural comparatives like "quieter".',
    examples: [
      { original: 'much more quiet', correction: 'much quieter', sessionId: 6, date: 'Dec 7' },
    ],
    exercises: [
      {
        prompt: 'Working from home in the morning is much ___ than the open office.',
        answer: 'quieter',
        options: ['more quiet', 'quieter', 'most quiet', 'quietly'],
        hint: 'Use the crisp "-er" comparative form.',
      },
    ],
  },
]

export const DEFAULT_SETTINGS: UserSettings = {
  name: 'Alex Rivera',
  goal: 'IELTS',
  targetScore: 78,
  accentTarget: 'Neutral',
  reminderTime: '19:30',
  reminderEnabled: true,
}
