import Logo from "../../assets/logo.svg?react";
import { Container } from "../Container";

const buttonStyle = `
  p-[10px_20px] bg-[#FF9F43] rounded-lg shadow-[0_5px_0_#C46A12] border-2 border-[#C46A12] font-bold hover:border-[#C46A12]
  hover:bg-[#FFB366] hover:-translate-y-0.5 hover:shadow-[0_7px_0_#C46A12]
  active:translate-y-[5px] active:shadow-[0_0_0_#C46A12]
  transition duration-200 ease-out
`;

export const Header = () => {
  return (
    <header className="bg-[#c3e8ff] border-[0_0_6px_0] border-[#8db8d3] py-4">
      <Container>
        <div className="flex items-center justify-between">
          <Logo width={263} height={60} />
          <button className={`${buttonStyle}`}>Settings</button>
        </div>
      </Container>
    </header>
  );
};
