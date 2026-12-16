import type { ReactNode } from 'react';

import { Body, H2, Overline } from '@/components/ui/Typography';

import clsx from 'clsx';

type SectionHeaderProps = {
  id?: string;
  overline?: string;
  title: string | ReactNode;
  description?: string | ReactNode;
  className?: string;
  gradient?: boolean;
  align?: 'left' | 'center';
};

const SectionHeader = ({
  id,
  overline,
  title,
  description,
  className,
  gradient = false,
  align = 'center',
}: SectionHeaderProps) => {
  const isCentered = align === 'center';

  return (
    <div className={clsx('space-y-6', isCentered ? 'text-center' : 'text-left', className)}>
      {overline && (
        <div className={clsx(isCentered && 'flex justify-center')}>
          <Overline>{overline}</Overline>
        </div>
      )}

      <H2 id={id} gradient={gradient}>
        {title}
      </H2>

      {description && (
        <Body className={clsx('max-w-4xl', isCentered && 'mx-auto')}>{description}</Body>
      )}
    </div>
  );
};

export default SectionHeader;
