import { useState } from 'react';
import type { ProjectItem } from '../../shared/types.ts';
import { isSafeUrl } from '../utils/validation.ts';
import { ParkSmartConcept } from './concepts/ParkSmartConcept.tsx';
import { CivicConnectConcept } from './concepts/CivicConnectConcept.tsx';
import { BuildConnectConcept } from './concepts/BuildConnectConcept.tsx';

interface ProjectArtworkProps {
  title: string;
  imageUrl: string;
  previewType?: ProjectItem['previewType'];
  className?: string;
}

export function ProjectArtwork({
  title,
  imageUrl,
  previewType = 'abstract',
  className = '',
}: ProjectArtworkProps) {
  const [failed, setFailed] = useState(false);

  if (previewType === 'parksmart' && (!imageUrl || failed)) {
    return <ParkSmartConcept />;
  }

  if (previewType === 'civicconnect' && (!imageUrl || failed)) {
    return <CivicConnectConcept />;
  }

  if (previewType === 'buildconnect' && (!imageUrl || failed)) {
    return <BuildConnectConcept />;
  }

  const canRenderImg = Boolean(imageUrl && !failed && isSafeUrl(imageUrl, true));
  if (canRenderImg) {
    return (
      <img
        src={imageUrl}
        alt={title}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full rounded-xl border border-slate-200 object-cover transition-transform duration-300 group-hover:scale-[1.02] ${className}`}
      />
    );
  }

  return (
    <div
      aria-label={title}
      className={`relative flex h-56 w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 ${className}`}
    >
      <span className="font-display text-lg font-semibold text-slate-700">{title}</span>
    </div>
  );
}
