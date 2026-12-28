import type { Badge, Button } from '@/components/atoms';
import type { ComposedDropdownContents } from '@/components/molecules';
import type { ComponentProps, ElementType } from 'react';

type Document = {
  name: string;
  updatedAt: string;
  thumbnailUrl: string;
};

export type Props = {
  document: Document;
  uploading?: boolean;
  processingLabel?: string;
  mode: 'list' | 'grid';

  isFirst: boolean;
  isLast: boolean;

  contextMenuContents?: ComposedDropdownContents;

  mainButtonDropdownContents?: ComposedDropdownContents;
  mainButtonContent?: string;
  mainButtonClick?: () => void | Promise<void>;
  mainButtonListVariant?: ComponentProps<typeof Button>['variant'];
  Image?: ElementType;

  onClick?: () => void;

  secondaryButtonOnClickView?: () => void | Promise<void>;
  secondaryButtonContent?: string;

  badge?: {
    children: string;
    variant: ComponentProps<typeof Badge>['variant'];
  };

  search?: string;

  wrapperClassName?: string
};
