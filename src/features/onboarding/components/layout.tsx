import Image from "next/image";
import { ReactNode } from "react";

interface OnboardinglayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

const Onboardinglayout: React.FC<OnboardinglayoutProps> = (props) => {
  return (
    <div className="flex min-h-screen flex-col gap-4 items-center justify-center bg-background">
      <div className="flex gap-2 items-center">
        <Image
          src={"/qrave-brand-kit/preview/qrave-icon-preview.png"}
          alt="qrave-logo"
          width={48}
          height={48}
        />
        <h1 className="text-xl font-bold">Qrave</h1>
      </div>
      <div className="flex flex-col gap-1.5 items-center">
        <h2 className="text-3xl font-bold">{props.title}</h2>
        <p className="text-muted-foreground text-center text-sm whitespace-pre-line">{props.subtitle}</p>
      </div>
      {props.children}
    </div>
  );
};

export default Onboardinglayout;
