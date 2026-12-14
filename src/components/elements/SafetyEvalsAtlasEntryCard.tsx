import React from 'react';

import Badge from '../shared/Badge';
import Card from '../shared/Card';
import CardContent from '../shared/CardContent';
import CardTitle from '../shared/CardTitle';
import HyperLink from '../shared/HyperLink';
import Tag from '../shared/Tag';
import { SafetyEvalsAtlasEntry } from '../../types/SafetyEvalsAtlas';

type SafetyEvalsAtlasEntryCardProps = {
  entry: SafetyEvalsAtlasEntry;
};

const SafetyEvalsAtlasEntryCard = (
  props: SafetyEvalsAtlasEntryCardProps,
): React.ReactElement => {
  const { entry } = props;

  const topics = [entry.topic, ...(entry.secondaryTopics || [])];

  return (
    <Card>
      <CardContent>
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-gray-600">
          <Badge className="uppercase tracking-wide">{entry.status}</Badge>
          <span>{entry.type}</span>
          <span aria-hidden="true">·</span>
          <span>{entry.company}</span>
          <span aria-hidden="true">·</span>
          <span>{entry.year}</span>
        </div>

        <CardTitle link={{ url: entry.url }} newTab>
          {entry.title}
        </CardTitle>

        {entry.authors ? (
          <div className="mb-3 font-light text-sm text-gray-700">
            {entry.authors}
          </div>
        ) : null}

        <div className="mb-3 flex flex-wrap gap-2">
          {topics.map((topicName) => (
            <Tag key={topicName} tag={{ name: topicName }} />
          ))}
        </div>

        <div className="mb-4 text-xs text-gray-500 font-light space-y-1">
          {entry.statusDetail ? <p>{entry.statusDetail}</p> : null}
          {entry.dateAdded ? (
            <p>
              Added
              {' '}
              {entry.dateAdded}
            </p>
          ) : null}
        </div>

        <div className="space-y-4">
          {entry.card.map((block) => (
            <div key={`${entry.id}-${block.label}-${block.text.slice(0, 24)}`}>
              <div className="text-xs uppercase tracking-wide text-gray-500 mb-1">
                {block.label}
              </div>
              <p className="font-light text-sm leading-relaxed text-gray-800">
                {block.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <HyperLink
            link={{ url: entry.url }}
            newTab
            className="text-sm text-red-600"
          >
            Open source
          </HyperLink>
        </div>
      </CardContent>
    </Card>
  );
};

export default SafetyEvalsAtlasEntryCard;
