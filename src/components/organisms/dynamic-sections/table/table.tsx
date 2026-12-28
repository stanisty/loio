import { Checklist, ComparingPlans } from './components';

import { type TableSection } from '../types';

export const SectionTable = (props: TableSection) => {
  const { title, subtitle, variant } = props;

  return (
    <section>
      <div className="max-xs:mb-8 max-xs:text-left mb-20 flex w-full flex-col items-start gap-3 text-center max-md:mb-15">
        <p className="text-4-xl text-dark-700 max-xs:text-3xl w-full font-semibold">{title}</p>
        <p className="font-regular text-dark-400 w-full text-base">{subtitle}</p>
      </div>
      {variant === 'comparing-plans' && <ComparingPlans {...props} />}
      {variant === 'checklist' && <Checklist {...props} />}
    </section>
  );
};
