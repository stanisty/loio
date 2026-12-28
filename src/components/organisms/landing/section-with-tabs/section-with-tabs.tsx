'use client';

import { type ElementType, useState } from 'react';

import Image from 'next/image';

import { cn } from '@/lib/utils';

import { Tab } from './components';

export type SectionWithTabsTab = {
  title: string;
  description: string;
  Icon?: ElementType;
  imgSrc: string;
};

type Props = {
  title: string;
  tabs: SectionWithTabsTab[];
  imageAlt: string;
  className?: string;
};

export const SectionWithTabs = ({ title, tabs, imageAlt, className }: Props) => {
  const [selectedTab, setSelectedTab] = useState(0);

  const handleSelect = (index: number) => () => {
    setSelectedTab(index);
  };

  return (
    <div
      className={cn(
        'bg-paper-100 rounded-2lg mb-20 flex justify-between gap-10 pt-10 pr-10 pl-7 max-md:mb-15 max-md:flex-col max-md:pt-6 max-md:pr-6 max-md:pl-4 max-xs:mb-12 max-xs:px-3',
        className
      )}
    >
      <div className="h-119 pb-10 max-md:h-106 max-md:pb-0">
        <p className="text-dark-700 mb-12 px-5 text-3xl font-semibold max-md:mb-10 max-md:px-4 max-md:text-2xl">{title}</p>
        <div className="flex max-w-100 flex-col gap-3 max-md:max-w-none">
          {tabs.map(({ title, description, Icon }, index) => (
            <Tab title={title} description={description} Icon={Icon} key={index} selected={selectedTab === index} onClick={handleSelect(index)} />
          ))}
        </div>
      </div>
      <div className="relative aspect-[524/520] max-w-131 flex-1 self-end max-md:max-w-none max-md:self-auto max-xs:aspect-[311/284]">
        <Image fill src={tabs[selectedTab].imgSrc} alt={imageAlt} className="max-md:px-3" sizes="(max-width: 479px) 76vw, (max-width: 1023px) 70vw, 47vw" />
      </div>
    </div>
  );
};
