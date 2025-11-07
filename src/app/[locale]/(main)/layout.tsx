import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const MainAppLayout = ({ children }: Props) => {
  return (
    <div>
      <div>{children}</div>
    </div>
  );
};

export default MainAppLayout;
