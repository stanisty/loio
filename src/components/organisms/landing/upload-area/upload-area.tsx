import { FileUpIcon } from "@/icons";

type Props = {
  title?: string;
  subTitle: string;
};

export const UploadArea = ({ title, subTitle }: Props) => (
  <div className="flex flex-col items-center">
    <FileUpIcon className="mb-2 size-8 text-celtic-blue-100" />
    {title && (
      <p className="mb-0.5 text-base font-medium text-celtic-blue-100">
        {title}
      </p>
    )}
    <p className="text-xs font-normal text-dark-400">{subTitle}</p>
  </div>
);
