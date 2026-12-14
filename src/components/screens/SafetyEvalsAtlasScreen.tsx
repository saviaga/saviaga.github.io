import React, { useMemo, useState } from 'react';

import SafetyEvalsAtlasEntryCard from '../elements/SafetyEvalsAtlasEntryCard';
import PageLayout from '../layouts/PageLayout';
import Button, { BUTTON_KIND_SECONDARY } from '../shared/Button';
import Cards, { cardModeGrid } from '../shared/Cards';
import PageHeader from '../shared/PageHeader';
import Row from '../shared/Row';
import SEO from '../shared/SEO';
import {
  SafetyEvalsAtlasData,
  SafetyEvalsAtlasEntry,
} from '../../types/SafetyEvalsAtlas';

type ViewMode = 'papers' | 'taxonomy';

type SafetyEvalsAtlasScreenProps = {
  data: SafetyEvalsAtlasData;
};

const STATUS_ORDER = [
  'peer-reviewed',
  'preprint',
  'workshop',
  'lab report',
  'blog',
  'system card',
  'software',
  'industry framework',
  'agenda / position paper',
];

const TYPE_OPTIONS = ['Paper', 'Benchmark', 'Report'];

const OTHER_COMPANY = 'Other/unknown';

const EVIDENCE_MAPS = [
  {
    name: 'llm-situational-awareness-evidence-map',
    url: 'https://github.com/saviaga/llm-situational-awareness-evidence-map',
  },
  {
    name: 'llm-safety-eval-methods-map',
    url: 'https://github.com/saviaga/llm-safety-eval-methods-map',
  },
];

const normalize = (value: string): string => value.trim().toLowerCase();

const entryMatchesSearch = (entry: SafetyEvalsAtlasEntry, query: string): boolean => {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) {
    return true;
  }

  const haystack = normalize([
    entry.title,
    entry.authors || '',
    entry.company,
    entry.status,
    entry.statusDetail,
    entry.type,
    entry.topic,
    ...(entry.secondaryTopics || []),
    ...entry.card.flatMap((block) => [block.label, block.text]),
  ].join(' '));

  return words.every((word) => haystack.includes(word));
};

const entryHasTopic = (entry: SafetyEvalsAtlasEntry, topic: string): boolean => {
  if (!topic) {
    return true;
  }
  if (entry.topic === topic) {
    return true;
  }
  return (entry.secondaryTopics || []).includes(topic);
};

const sortEntries = (entries: SafetyEvalsAtlasEntry[]): SafetyEvalsAtlasEntry[] => (
  [...entries].sort((a, b) => {
    const yearDiff = Number(b.year) - Number(a.year);
    if (yearDiff !== 0) {
      return yearDiff;
    }
    return a.title.localeCompare(b.title);
  })
);

const SafetyEvalsAtlasScreen = (
  props: SafetyEvalsAtlasScreenProps,
): React.ReactElement => {
  const { data } = props;

  const [view, setView] = useState<ViewMode>('papers');
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState('');
  const [type, setType] = useState('');
  const [company, setCompany] = useState('');
  const [status, setStatus] = useState('');
  const [year, setYear] = useState('');

  const totalCount = data.entries.length;

  const companyOptions = useMemo(() => {
    const values = Array.from(new Set(data.entries.map((entry) => entry.company)));
    const named = values
      .filter((value) => value !== OTHER_COMPANY)
      .sort((a, b) => a.localeCompare(b));
    if (values.includes(OTHER_COMPANY)) {
      named.push(OTHER_COMPANY);
    }
    return named;
  }, [data.entries]);

  const statusOptions = useMemo(() => {
    const present = new Set(data.entries.map((entry) => entry.status));
    return STATUS_ORDER.filter((value) => present.has(value));
  }, [data.entries]);

  const yearOptions = useMemo(() => {
    const values = Array.from(new Set(data.entries.map((entry) => entry.year)));
    return values.sort((a, b) => Number(b) - Number(a));
  }, [data.entries]);

  const topicCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    data.topics.forEach((item) => {
      counts[item.name] = 0;
    });
    data.entries.forEach((entry) => {
      const names = [entry.topic, ...(entry.secondaryTopics || [])];
      Array.from(new Set(names)).forEach((name) => {
        if (Object.prototype.hasOwnProperty.call(counts, name)) {
          counts[name] += 1;
        }
      });
    });
    return counts;
  }, [data.entries, data.topics]);

  const filteredEntries = useMemo(() => {
    const matches = data.entries.filter((entry) => (
      entryMatchesSearch(entry, search)
      && entryHasTopic(entry, topic)
      && (!type || entry.type === type)
      && (!company || entry.company === company)
      && (!status || entry.status === status)
      && (!year || entry.year === year)
    ));
    return sortEntries(matches);
  }, [company, data.entries, search, status, topic, type, year]);

  const filtersActive = Boolean(search || topic || type || company || status || year);

  const clearFilters = (): void => {
    setSearch('');
    setTopic('');
    setType('');
    setCompany('');
    setStatus('');
    setYear('');
  };

  const selectTopicFromTaxonomy = (topicName: string): void => {
    clearFilters();
    setTopic(topicName);
    setView('papers');
  };

  const resultSummary = (() => {
    if (!filtersActive) {
      return `${totalCount} entries in the atlas.`;
    }
    const parts = [`${filteredEntries.length} of ${totalCount} entries match`];
    if (topic) {
      parts.push(`topic: ${topic}`);
    }
    if (type) {
      parts.push(`type: ${type}`);
    }
    if (company) {
      parts.push(`company/lab: ${company}`);
    }
    if (status) {
      parts.push(`status: ${status}`);
    }
    if (year) {
      parts.push(`year: ${year}`);
    }
    if (search.trim()) {
      parts.push(`search: “${search.trim()}”`);
    }
    return `${parts[0]} · ${parts.slice(1).join(' · ')}.`;
  })();

  const selectClassName = 'w-full border border-solid border-black rounded px-2 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-1';
  const labelClassName = 'block text-xs uppercase tracking-wide text-gray-600 mb-1';

  return (
    <PageLayout>
      <SEO
        title="Safety Evals Atlas"
        description={data.description}
      />

      <Row>
        <PageHeader>{data.title}</PageHeader>
      </Row>

      <p className="mb-6 font-light leading-relaxed max-w-3xl">
        {data.description}
      </p>

      <div
        className="mb-8 inline-flex rounded border border-gray-300 overflow-hidden"
        role="tablist"
        aria-label="Safety Evals Atlas views"
      >
        <button
          type="button"
          role="tab"
          aria-selected={view === 'papers'}
          aria-pressed={view === 'papers'}
          className={`px-4 py-2 text-xs uppercase tracking-wider font-medium transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-600 ${
            view === 'papers'
              ? 'bg-black text-white'
              : 'bg-white text-black hover:bg-gray-100'
          }`}
          onClick={(): void => setView('papers')}
        >
          Papers
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={view === 'taxonomy'}
          aria-pressed={view === 'taxonomy'}
          className={`px-4 py-2 text-xs uppercase tracking-wider font-medium transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-600 ${
            view === 'taxonomy'
              ? 'bg-black text-white'
              : 'bg-white text-black hover:bg-gray-100'
          }`}
          onClick={(): void => setView('taxonomy')}
        >
          Taxonomy
        </button>
      </div>

      {view === 'papers' ? (
        <div>
          <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="sm:col-span-2 lg:col-span-3">
              <label className={labelClassName} htmlFor="atlas-search">
                Search
              </label>
              <input
                id="atlas-search"
                type="search"
                value={search}
                onChange={(event): void => setSearch(event.target.value)}
                placeholder="Search titles, authors, topics, card text…"
                className={`${selectClassName} w-full`}
              />
            </div>

            <div>
              <label className={labelClassName} htmlFor="atlas-topic">
                Topic
              </label>
              <select
                id="atlas-topic"
                value={topic}
                onChange={(event): void => setTopic(event.target.value)}
                className={selectClassName}
              >
                <option value="">All</option>
                {data.topics.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClassName} htmlFor="atlas-type">
                Type
              </label>
              <select
                id="atlas-type"
                value={type}
                onChange={(event): void => setType(event.target.value)}
                className={selectClassName}
              >
                <option value="">All</option>
                {TYPE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClassName} htmlFor="atlas-company">
                Company / lab
              </label>
              <select
                id="atlas-company"
                value={company}
                onChange={(event): void => setCompany(event.target.value)}
                className={selectClassName}
              >
                <option value="">All</option>
                {companyOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClassName} htmlFor="atlas-status">
                Publication status
              </label>
              <select
                id="atlas-status"
                value={status}
                onChange={(event): void => setStatus(event.target.value)}
                className={selectClassName}
              >
                <option value="">All</option>
                {statusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClassName} htmlFor="atlas-year">
                Year
              </label>
              <select
                id="atlas-year"
                value={year}
                onChange={(event): void => setYear(event.target.value)}
                className={selectClassName}
              >
                <option value="">All</option>
                {yearOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-sm font-light text-gray-700" aria-live="polite">
              {resultSummary}
            </p>
            {filtersActive ? (
              <Button kind={BUTTON_KIND_SECONDARY} onClick={clearFilters}>
                Clear filters
              </Button>
            ) : null}
          </div>

          {filteredEntries.length ? (
            <Cards mode={cardModeGrid}>
              {filteredEntries.map((entry) => (
                <SafetyEvalsAtlasEntryCard key={entry.id} entry={entry} />
              ))}
            </Cards>
          ) : (
            <p className="font-light text-gray-700">
              No entries match the current search and filters.
            </p>
          )}
        </div>
      ) : (
        <div>
          <div className="mb-6">
            <Button
              kind={BUTTON_KIND_SECONDARY}
              onClick={(): void => setView('papers')}
            >
              Back to papers
            </Button>
          </div>

          <p className="mb-4 text-sm font-light text-gray-600">
            Counts include entries where the topic is the main topic or a secondary one.
          </p>

          <div className="overflow-x-auto">
            <table className="min-w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-300">
                  <th scope="col" className="py-3 pr-4 text-xs uppercase tracking-wide text-gray-600">
                    Topic
                  </th>
                  <th scope="col" className="py-3 pr-4 text-xs uppercase tracking-wide text-gray-600">
                    What it covers
                  </th>
                  <th scope="col" className="py-3 text-xs uppercase tracking-wide text-gray-600 whitespace-nowrap">
                    Entries
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.topics.map((item) => (
                  <tr key={item.name} className="border-b border-gray-200 align-top">
                    <th scope="row" className="py-4 pr-4 font-medium">
                      <button
                        type="button"
                        className="text-left text-red-600 hover:text-red-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-1 rounded"
                        onClick={(): void => selectTopicFromTaxonomy(item.name)}
                      >
                        {item.name}
                      </button>
                    </th>
                    <td className="py-4 pr-4 font-light text-sm text-gray-700 min-w-[16rem]">
                      {item.description}
                    </td>
                    <td className="py-4 text-sm whitespace-nowrap">
                      {topicCounts[item.name] || 0}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <footer className="mt-16 pt-8 border-t border-gray-200 text-sm font-light text-gray-600">
        <p>
          Compiled by Claudia Flores-Saviaga from her
          {' '}
          <a
            href={EVIDENCE_MAPS[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-600 hover:text-red-500"
          >
            public evidence maps
          </a>
          {' '}
          (
          <a
            href={EVIDENCE_MAPS[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-600 hover:text-red-500"
          >
            {EVIDENCE_MAPS[0].name}
          </a>
          {' '}
          and
          {' '}
          <a
            href={EVIDENCE_MAPS[1].url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-600 hover:text-red-500"
          >
            {EVIDENCE_MAPS[1].name}
          </a>
          ).
        </p>
      </footer>
    </PageLayout>
  );
};

export default SafetyEvalsAtlasScreen;
