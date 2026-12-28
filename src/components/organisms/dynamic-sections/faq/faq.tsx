'use client';

import { Fragment, type ReactNode, useState } from 'react';

import { type FaqSection } from '../types';

import { MinusIcon, PlusV2Icon } from '@/icons';
import { cn } from '@/lib/utils';

export type FaqItem = {
  id: string | number;
  question: string;
  answer: ReactNode;
};

type Props = FaqSection & {
  className?: string;
};

const AccordionTitle = ({ variant }: { variant: 'line' | 'centered' }) => {
  if (variant === 'centered') {
    return <p className="text-4-xl text-dark-700 max-xs:text-left max-xs:text-3xl text-center font-semibold">FAQ</p>;
  }

  return (
    <div className="flex items-center gap-7">
      <h3 className="text-dark-700 text-2xl font-semibold">FAQ</h3>
      <div className="bg-grey-400 h-px flex-1" />
    </div>
  );
};

const FaqAccordionItem = ({ question, answer }: Pick<FaqItem, 'question' | 'answer'>) => {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      aria-expanded={open}
      className="cursor-pointer not-first-of-type:pt-6 not-last-of-type:pb-6 outline-none focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring focus-visible:ring-offset-1 focus-visible:ring-offset-focus-ring-offset rounded-md"
      onClick={() => setOpen((prev) => !prev)}
    >
      <div className="flex items-center justify-between gap-10">
        <p className="text-dark-700 flex-1 text-left text-lg font-medium">{question}</p>
        <PlusV2Icon className={cn('text-dark-500 size-5', { hidden: open })} />
        <MinusIcon className={cn('text-dark-500 hidden size-5', { block: open })} />
      </div>
      <div
        className={cn(
          'grid transition-[grid-template-rows,opacity,margin] duration-(--duration-slow) ease-in-out',
          open ? 'mt-3 grid-rows-[1fr] opacity-100 [&>div]:pr-14 [&>div]:pb-1' : 'grid-rows-[0fr] opacity-0'
        )}
      >
        <div className="overflow-hidden text-left">{answer}</div>
      </div>
    </button>
  );
};

export const Faq = ({ items, variant = 'list', titleVariant = 'line', className }: Props) => {
  if (variant === 'accordion') {
    return (
      <section className={cn('max-xs:px-0 flex flex-col gap-9 px-10', className)}>
        <AccordionTitle variant={titleVariant} />
        <div className="flex flex-col">
          {items.map(({ id, question, answer }, index) => (
            <Fragment key={id}>
              <FaqAccordionItem question={question} answer={answer} />
              {index !== items.length - 1 && <div className="bg-grey-400 h-px" />}
            </Fragment>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className={className}>
      <h2 className="text-5-xl text-dark-700 max-md:text-4-xl max-xs:mb-10 mb-20 text-center font-semibold max-md:mb-12 max-md:text-left">
        FAQ
      </h2>
      <div className="max-xs:gap-6 flex flex-col gap-15 max-md:gap-12">
        {items.map(({ id, question, answer }, index) => (
          <Fragment key={id}>
            <div className="max-xs:flex-col max-xs:gap-2 flex gap-10 max-md:gap-12">
              <h3 className="text-dark-700 basis-[580px] pr-32 text-2xl font-semibold max-md:flex-1 max-md:pr-0 max-md:text-xl">
                {question}
              </h3>
              <div className="text-dark-700 basis-[580px] text-base font-normal max-md:flex-1">{answer}</div>
            </div>
            {index !== items.length - 1 && <span className="bg-grey-400 h-0.25" />}
          </Fragment>
        ))}
      </div>
    </section>
  );
};
