import Header from "@/components/layout/Header";
import type { ReactNode } from "react";

const WebLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex min-h-screen w-full flex-col items-center">
      <Header />
      <main className="w-full max-w-6xl py-4">{children}</main>
    </div>
  );
};

export default WebLayout;
