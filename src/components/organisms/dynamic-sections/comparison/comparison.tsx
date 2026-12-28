import { ReceiptItem } from './components';

import { type ComparisonSection } from '../types';

export const Comparison = ({
  title = 'Stop paying for separate document tools',
  subtitle = (
    <>
      Loio gives you one complete workflow <br className="hidden max-xs:block" /> for $11 per month.
    </>
  ),
}: ComparisonSection) => (
  <section>
    <h2 className="mb-3 text-center text-4-xl font-semibold text-dark-700 max-xs:text-left max-xs:text-3xl">{title}</h2>
    <div className="mb-15 text-center text-lg font-normal text-dark-400 max-xs:mb-8 max-xs:text-left max-xs:text-base max-xs:font-regular">
      {subtitle}
    </div>
    <div className="flex gap-20 max-md:gap-10 max-sm:flex-col max-sm:gap-6">
      <ReceiptItem variant="old" />
      <ReceiptItem variant="new" />
    </div>
  </section>
);
