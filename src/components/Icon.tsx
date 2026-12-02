type IconName =
  | 'search'
  | 'book'
  | 'layers'
  | 'refresh'
  | 'compass'
  | 'check'
  | 'arrow-right'
  | 'arrow-left'
  | 'clock'
  | 'spark'
  | 'close'
  | 'note'
  | 'download'
  | 'upload'
  | 'chevron-right'
  | 'target'
  | 'flame'
  | 'filter';

const paths: Record<IconName, string> = {
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.35-4.35',
  book: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Zm0 15A2.5 2.5 0 0 1 6.5 18H20',
  layers: 'M12 3 3 7.5l9 4.5 9-4.5L12 3Zm-9 9 9 4.5 9-4.5M3 16.5 12 21l9-4.5',
  refresh: 'M21 12a9 9 0 1 1-3.2-6.9M21 4v5h-5',
  compass: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm4-14-2.5 5.5L8 16l2.5-5.5L16 8Z',
  check: 'm4 12.5 5 5L20 6.5',
  'arrow-right': 'M4 12h16m0 0-6-6m6 6-6 6',
  'arrow-left': 'M20 12H4m0 0 6-6m-6 6 6 6',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-15v5l3.5 2',
  spark: 'M12 3v4m0 10v4M3 12h4m10 0h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8m0-12.8-2.8 2.8m-7.2 7.2-2.8 2.8',
  close: 'M6 6l12 12M18 6 6 18',
  note: 'M5 4h14v12l-4 4H5V4Zm10 16v-4h4M8 8h8M8 12h5',
  download: 'M12 3v12m0 0 4-4m-4 4-4-4M4 17v3h16v-3',
  upload: 'M12 16V3m0 0 4 4m-4-4L8 7M4 17v3h16v-3',
  'chevron-right': 'm9 5 7 7-7 7',
  target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-4a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm0-4a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  flame: 'M12 22c4 0 6.5-2.7 6.5-6.2 0-4.3-4.3-6.4-4.3-10.8 0-1-.4-2-1-2.5 0 3.4-3.4 4.6-3.4 8.2 0 1.4.6 2.4 1.4 3.1-.2-1.8.7-3.3 1.7-4.2.4 2.7 3.6 3.6 3.6 6.4 0 2.3-1.6 4-4 4',
  filter: 'M4 6h16M7 12h10M10 18h4',
};

export function Icon({
  name,
  size = 20,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export type { IconName };
