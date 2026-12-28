import { Logo } from '@/components/atoms';
import type { BaseLandingFooterMainLink, BaseLandingFooterMainLinksSection, Props, View } from './types';
import { cn } from '@/lib/utils';
import { MailIcon, MapPin2Icon } from '@/icons';
import { format } from 'date-fns';
import { useCallback, useMemo } from 'react';
import { useDeviceType } from '@/hooks';
import { SheetFooterLink } from './components';
import { PopoverFooterLink } from './components/popover-footer-link/popover-footer-link';

const linkStyles =
  'w-fit py-0.5 px-1 text-dark-500 line-clamp-3 text-sm font-normal transition-colors rounded-xs-2 hover:text-dark-800 hover:bg-grey-300';

export const BaseLandingFooter = (props: Props) => {
  const {
    mainLinksSections,
    Link = 'a',
    socials,
    contactEmail,
    location,
    domain,
    subLinks,
    className,
    hideLinks = false,
  } = props;
  const deviceType = useDeviceType();

  const renderLink = useCallback(
    (
      { className, blank, scroll, popoverContent, children, view, ...rest }: BaseLandingFooterMainLink & { view: View },
      index: number
    ) => {
      if (popoverContent) {
        if (view === 'sheet' && deviceType === 'mobile') {
          return (
            <SheetFooterLink
              popoverContent={popoverContent}
              linkStyles={linkStyles}
              children={children}
              key={index}
              className={className}
            />
          );
        }

        if (view === 'popover' && deviceType !== 'mobile') {
          return (
            <PopoverFooterLink
              popoverContent={popoverContent}
              linkStyles={linkStyles}
              children={children}
              key={index}
              className={className}
            />
          );
        }
      }

      if (rest.href) {
        return (
          <li className="contents" key={`${children}-${rest.href}`}>
            <Link {...rest} {...(blank && { target: '_blank' })} scroll={scroll} className={cn(linkStyles, className)}>
              {children}
            </Link>
          </li>
        );
      }

      return (
        <li className="contents" key={`${children}-${rest.href}`}>
          <p {...rest} className={cn(linkStyles, className)}>
            {children}
          </p>
        </li>
      );
    },
    [Link, deviceType]
  );

  const renderSection = useCallback(
    ({ key, links, title, linkClassName, view }: BaseLandingFooterMainLinksSection & { view: View }) => (
      <li key={key}>
        <span className="text-sm font-medium">{title}</span>
        <ul className={cn('mt-4 flex flex-col', linkClassName)}>
          {links.map((link, index) => renderLink({ ...link, view }, index))}
        </ul>
      </li>
    ),
    [renderLink]
  );

  const columns = useMemo(() => {
    const columns: [BaseLandingFooterMainLinksSection[], BaseLandingFooterMainLinksSection[]] = [[], []];

    mainLinksSections.forEach((section, index) => {
      columns[index % 2].push(section);
    });

    return columns;
  }, [mainLinksSections]);

  return (
    <footer
      className={cn(
        'bg-background max-xs:px-6 max-xs:pt-8 max-xs:pb-4 rounded-t-3xl px-10 pt-15 pb-6 max-lg:pt-10',
        className
      )}
    >
      {!hideLinks && (
        <nav className="border-b-grey-600 border-b pb-8">
          <ul className="max-xs:hidden grid grid-cols-4 gap-6 gap-y-10 max-md:grid-cols-2">
            {mainLinksSections.map((section) => renderSection({ ...section, view: 'popover' }))}
          </ul>
          <ul className="max-xs:flex hidden gap-x-6">
            {columns.map((sections, index) => (
              <li key={index} className="flex-1">
                <ul className="flex flex-col gap-y-10">
                  {sections.map((section) => renderSection({ ...section, view: 'sheet' }))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="mt-10 flex items-center gap-24.25 max-md:gap-10 max-sm:mt-8 max-sm:flex-col">
        <div className="flex flex-1 items-center max-sm:w-full max-sm:justify-between">
          <Logo icon={{ background: true }} />

          <ul className="max-xs:flex-1 max-xs:justify-end ml-15 flex items-center gap-5 max-md:ml-8">
            {socials.map(({ href, icon, key, label }) => (
              <li className="contents" key={key}>
                <Link target="_blank" className="text-dark-800" href={href} aria-label={label}>
                  {icon}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <ul className="flex gap-8 max-sm:w-full max-sm:justify-between">
          <li className="max-xs:flex-col max-xs:items-center max-xs:flex-1 max-xs:text-center max-xs:max-w-full flex items-center gap-1 text-xs max-md:max-w-57 max-md:items-start">
            <div>
              <MapPin2Icon className="size-3.5" />
            </div>
            <p className="max-xs:max-w-34 mx-auto">{location}</p>
          </li>
          <li className="contents">
            <Link
              href={`mailto:${contactEmail}`}
              className="text-dark-800 max-xs:flex-col max-xs:items-center max-xs:flex-1 max-xs:text-center flex items-center gap-1 text-xs max-md:items-start"
            >
              <MailIcon className="size-3.5" />
              {contactEmail}
            </Link>
          </li>
        </ul>
      </div>

      <div className="max-xs:mt-8 max-xs:flex-col-reverse max-xs:items-center max-xs:gap-6 mt-10 flex items-center max-md:items-end">
        <span className="text-dark-400 font-regular max-xs:text-center flex-1 text-xs">
          © {format(new Date(), 'yyyy')} {domain}. All rights reserved.
        </span>

        <nav className="contents">
          <ul className="items center max-xs:w-full flex gap-8 max-md:grid max-md:grid-cols-2 max-md:gap-y-3">
            {subLinks.map(({ className, blank, ...rest }) => (
              <li className="contents" key={`${rest.children}-${rest.href}`}>
                <Link
                  {...rest}
                  {...(blank && { target: '_blank' })}
                  className={cn(
                    'text-dark-400 hover:text-celtic-blue-100 text-xs font-normal transition-[color] max-md:text-center',
                    className
                  )}
                />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
};
