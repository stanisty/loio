import { type Props } from "./types";
import { Grid, List } from "./modes";

export const DocumentCard = (props: Props) => {
  const { mode, ...rest } = props;

  if (mode === "grid") {
    return <Grid {...rest} />;
  }

  if (mode === "list") {
    return <List {...rest} />;
  }

  return null;
};
