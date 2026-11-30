import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  /** compact fallback for a single section instead of the whole page */
  inline?: boolean;
}

interface State {
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Birthday site hiccup:", error, info);
  }

  render(): ReactNode {
    if (!this.state.error) return this.props.children;

    if (this.props.inline) {
      return (
        <div className="container-x py-16">
          <div className="card mx-auto max-w-md p-8 text-center">
            <p className="font-hand text-2xl text-mimi-deep">a candle fell over</p>
            <p className="mt-2 text-ink-soft">This part of the party needs a quick reset.</p>
            <button type="button" className="btn btn-primary mt-6" onClick={() => this.setState({ error: null })}>
              Try again
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-paper p-6 text-ink">
        <div className="card max-w-md p-8 text-center">
          <p className="font-hand text-2xl text-mimi-deep">oops — a candle fell over</p>
          <h1 className="mt-2 font-display text-3xl">Something went sideways.</h1>
          <p className="mt-3 text-ink-soft">The party is still on. Reload and we'll light them again.</p>
          <button type="button" className="btn btn-primary mt-6" onClick={() => window.location.reload()}>
            Reload the party
          </button>
        </div>
      </div>
    );
  }
}
