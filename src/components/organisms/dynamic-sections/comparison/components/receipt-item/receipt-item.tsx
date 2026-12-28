import { ArrowIcon, BaseCheckIcon, FilePenIcon, FolderDownIcon, LayoutTemplateIcon, SignIcon, SparklesIcon } from '@/icons';
import { cn } from '@/lib/utils';

type Props = {
  variant: 'old' | 'new';
};

const oldContent = [
  {
    Icon: LayoutTemplateIcon,
    text: 'Templates',
  },
  {
    Icon: FilePenIcon,
    text: 'PDF editing',
  },
  {
    Icon: SparklesIcon,
    text: 'AI review',
  },
  {
    Icon: SignIcon,
    text: 'eSignatures',
  },
  {
    Icon: FolderDownIcon,
    text: 'Document storage',
  },
];

const newContent = [
  'Skip drafting with templates',
  'Edit PDFs on the fly',
  'Get clear AI summaries',
  'Sign & send for signatures',
  'Keep documents organized',
];

export const ReceiptItem = ({ variant }: Props) => {
  const isOld = variant === 'old';

  return (
    <div
      className={cn('relative flex-1 rounded-md border border-grey-600 bg-surface-default pb-4 max-xs:pb-0', {
        'overflow-hidden border-none bg-grass-green-100 pb-0': !isOld,
      })}
    >
      {isOld && (
        <div className="absolute -top-1.5 -z-10 h-full w-full -rotate-3 rounded-md border border-grey-600 max-xs:top-0">
          <div className="absolute top-19 -left-px z-10 h-4 w-2 rounded-r-full border-t border-r border-b border-grey-600 bg-surface-default" />
          <div className="absolute top-19 -right-px z-10 h-4 w-2 rounded-l-full border-t border-b border-l border-grey-600 bg-surface-default" />
        </div>
      )}
      <div className="overflow-hidden px-7 py-5 max-xs:p-5">
        <p className={cn('mb-1 text-xs font-semibold text-dark-400 uppercase', { 'text-black-600': !isOld })}>
          {isOld ? 'The old way' : 'The Loio way'}
        </p>
        <p className="text-lg leading-6 font-semibold text-dark-700">
          {isOld ? 'Juggle several expensive tools' : 'Do more for less'}
        </p>
        {!isOld && (
          <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute top-0 right-0">
            <rect width="80" height="80" transform="translate(0 -28)" fill="var(--color-grass-green-100)" />
            <g filter="url(#filter0_i_2040_32460)">
              <path
                d="M62.7767 1.62828C68.482 8.42766 67.5951 18.5646 60.7958 24.27L48.4845 34.6005C41.6851 40.3058 31.5481 39.419 25.8427 32.6196C24.3068 30.789 23.2496 28.7162 22.656 26.5535C20.6277 25.5932 18.7684 24.1917 17.2314 22.36C11.5263 15.5606 12.413 5.42355 19.2123 -0.281742L31.5236 -10.6122C38.3229 -16.3173 48.46 -15.4303 54.1654 -8.63127C55.7012 -6.8009 56.7592 -4.72834 57.3529 -2.5658C59.3811 -1.60559 61.2397 -0.203311 62.7767 1.62828ZM49.9521 -5.09594C46.1992 -9.56809 39.5313 -10.1516 35.0589 -6.39892L22.7476 3.9315C18.2752 7.68429 17.6921 14.3522 21.4446 18.8247C21.7113 19.1425 21.9956 19.4382 22.2899 19.7166C22.8839 16.0431 24.7494 12.5574 27.8236 9.97781L40.1349 -0.352617C43.2083 -2.93139 46.9636 -4.16419 50.6833 -4.11213C50.4607 -4.4494 50.2181 -4.77891 49.9521 -5.09594ZM58.5634 5.16361C58.2965 4.84547 58.0129 4.54896 57.7183 4.27034C57.1245 7.94436 55.2591 11.4305 52.1845 14.0105L39.8731 24.3409C36.7997 26.9198 33.0446 28.1511 29.3249 28.099C29.5477 28.4367 29.7897 28.7668 30.056 29.0842C33.8088 33.5567 40.4766 34.1401 44.9491 30.3872L57.2605 20.0568C61.7329 16.3039 62.3163 9.63608 58.5634 5.16361ZM52.4243 1.57101C49.4196 1.00621 46.1951 1.7421 43.6703 3.86063L31.359 14.1911C28.8334 16.3103 27.5485 19.3592 27.5838 22.4173C30.5886 22.9822 33.8128 22.2463 36.3378 20.1277L48.6491 9.79723C51.1748 7.67789 52.4597 4.62919 52.4243 1.57101Z"
                fill="black"
                fillOpacity="0.55"
              />
            </g>
            <defs>
              <filter
                id="filter0_i_2040_32460"
                x="13.4712"
                y="-14.3726"
                width="53.0659"
                height="53.0951"
                filterUnits="userSpaceOnUse"
                colorInterpolationFilters="sRGB"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset dy="0.361698" />
                <feGaussianBlur stdDeviation="0.361698" />
                <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
                <feBlend mode="normal" in2="shape" result="effect1_innerShadow_2040_32460" />
              </filter>
            </defs>
          </svg>
        )}
      </div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="560"
        height="1"
        viewBox="0 0 560 1"
        fill="none"
        className={cn('w-full max-w-140', isOld && 'relative -left-px')}
      >
        <path
          d="M560 0.5H0"
          stroke={isOld ? 'var(--color-grey-600)' : 'var(--color-black-1000)'}
          strokeOpacity={isOld ? 1 : 0.08}
          strokeLinecap="square"
          strokeDasharray="4 4"
        />
      </svg>
      <div
        className={cn('absolute top-19 -left-px z-10 h-4 w-2 rounded-r-full border-t border-r border-b border-grey-600 bg-surface-default', {
          'left-0 border-none': !isOld,
        })}
      />
      <div
        className={cn('absolute top-19 -right-px z-10 h-4 w-2 rounded-l-full border-t border-b border-l border-grey-600 bg-surface-default', {
          'right-0 border-none': !isOld,
        })}
      />
      <ul className={cn('border-b border-grey-500 px-7 py-6 max-xs:px-5', { 'border-black-50': !isOld })}>
        {isOld
          ? oldContent.map(({ Icon, text }, index) => (
              <li
                key={index}
                className="flex items-center justify-between border-grey-300 py-4 text-sm font-medium text-dark-700 first:pt-0 last:pb-0 [&:not(:last-child)]:border-b"
              >
                <div className="flex items-center gap-2">
                  <Icon className="size-4 text-dark-700" /> {text}
                </div>
                <div className="flex items-center gap-1">
                  <ArrowIcon className="size-4 rotate-90 text-system-error" />
                  <p className="font-regular text-system-error">Extra cost</p>
                </div>
              </li>
            ))
          : newContent.map((text, index) => (
              <li
                key={index}
                className="flex items-center justify-between border-black-30 py-4 text-sm font-medium text-dark-700 first:pt-0 last:pb-0 [&:not(:last-child)]:border-b"
              >
                <div className="flex items-center gap-2">
                  <BaseCheckIcon className="size-4 text-dark-700" />
                  {text}
                </div>
                <p className="text-sm font-medium text-status-success">Included</p>
              </li>
            ))}
      </ul>
      <div
        className={cn('flex items-center justify-between px-7 pt-4 pb-5 max-xs:px-5', {
          'items-start': !isOld,
        })}
      >
        <p className={cn('pt-1.5 pb-0.5 text-sm font-medium text-dark-400', { 'text-black-600': !isOld })}>Total</p>
        <div>
          <div className="flex items-end gap-1">
            <p className={cn('text-xl font-semibold text-system-error', { 'text-dark-700': !isOld })}>
              {isOld ? '~$100+' : 'from $11'}
            </p>
            <p className={cn('pt-1 pb-0.5 text-sm font-semibold text-system-error', { 'text-dark-700': !isOld })}>/month</p>
          </div>
          {!isOld && <p className="text-xs font-regular text-black-600">All-in-one subscription</p>}
        </div>
      </div>
    </div>
  );
};
