import Logo from "../../assets/logo.svg?react";
import { useDialog } from "../../hooks/useDialog";
import { Button } from "../Button";
import { Container } from "../Container";
import { Settings } from "../Settings";

export const Header = () => {
  const { open } = useDialog();

  return (
    <header className="bg-[#c3e8ff] border-[0_0_6px_0] border-[#8db8d3] py-4">
      <Container>
        <div className="flex items-center justify-between">
          <Logo width={263} height={60} />
          <Button color="orange" onClick={() => open(<Settings />)}>
            Настройки
          </Button>
        </div>
      </Container>
    </header>
  );
};
