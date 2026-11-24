import type { ReactNode } from "react";

interface ReflectionLayoutProps {
  question: string;
  progress: number;
  total: number;
  children: ReactNode;
  navigation: ReactNode;
}

export function ReflectionLayout({
  question,
  progress,
  total,
  children,
  navigation,
}: ReflectionLayoutProps) {
  return (
    <main className="flex min-h-screen flex-col bg-[#0B1020] text-white">
      <header className="flex flex-[1] flex-col items-center justify-center px-6 text-center">
        <div className="mb-6 flex gap-2" aria-label={`Step ${progress} of ${total}`} role="progressbar" aria-valuenow={progress} aria-valuemin={1} aria-valuemax={total}>
          {Array.from({ length: total }).map((_, index) => (
            <span
              key={index}
              className={
                index < progress
                  ? "text-2xl text-cyan-200"
                  : "text-2xl text-white/20"
              }
              aria-hidden="true"
            >
              ★
            </span>
          ))}
        </div>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
          {question}
        </h1>
      </header>

      <section className="flex flex-[2] items-center justify-center px-6">
        <div className="w-full max-w-2xl">{children}</div>
      </section>

      <footer className="flex flex-[1] items-center justify-center px-6">
        {navigation}
      </footer>
    </main>
  );
}
