type Props = {
  search?: string;
  children: string;

  variant?: 'bold' | 'colored';
};

export const Highlight = (props: Props) => {
  const { children, search, variant = 'colored' } = props;

  if (!search) return children;

  const regex = new RegExp(`(${search})`, 'gi');
  const parts = children.split(regex);

  if (variant === 'bold') {
    return parts.map((part, index) =>
      regex.test(part) ? (
        <span key={index} className="font-semibold">
          {part}
        </span>
      ) : (
        <span key={index}>{part}</span>
      )
    );
  }

  return parts.map((part, index) =>
    regex.test(part) ? (
      <span key={index} className="bg-lemon-100 text-sunset-seal-brown">
        {part}
      </span>
    ) : (
      <span key={index}>{part}</span>
    )
  );
};
