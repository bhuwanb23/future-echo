"use client";

import { Component, type ReactNode } from "react";
import { COPY } from "@/content/copy";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ExperienceErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error("Experience error:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className="flex min-h-screen items-center justify-center bg-[#0B1020] px-6 text-center text-white">
          <div className="max-w-md space-y-4">
            <h1 className="text-2xl font-semibold">{COPY.errors.title}</h1>
            <p className="text-white/70">{COPY.errors.body}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-full border border-white/20 px-6 py-3 text-sm uppercase tracking-[0.2em] transition hover:border-cyan-200"
            >
              {COPY.errors.reload}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}