// Task 03 solution.
import { Component } from "react";

const mmss = (total) => `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;

export class Countdown extends Component {
  state = { remaining: this.props.seconds };
  finished = false;

  componentDidMount() {
    this.start();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.seconds !== this.props.seconds) {
      this.finished = false;
      // oxlint-disable-next-line react/no-did-update-set-state -- allowed when guarded by a prop comparison
      this.setState({ remaining: this.props.seconds });
      this.start();
    }
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  start() {
    clearInterval(this.timer);
    this.timer = setInterval(this.tick, 1000);
  }

  tick = () => {
    // The updater form: if several ticks are batched, each one starts from the previous result
    this.setState((s) => ({ remaining: Math.max(0, s.remaining - 1) }), this.checkFinished);
  };

  checkFinished = () => {
    if (this.state.remaining === 0 && !this.finished) {
      this.finished = true;
      clearInterval(this.timer);
      this.props.onFinish?.();
    }
  };

  render() {
    const { remaining } = this.state;
    return <p role="timer">{remaining > 0 ? `Offer ends in ${mmss(remaining)}` : "Offer ended"}</p>;
  }
}

export class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    this.props.onError?.(error);
  }

  render() {
    if (this.state.error) {
      return (
        this.props.fallback ?? (
          <div role="alert">
            <p>Something went wrong.</p>
            <button type="button" onClick={() => this.setState({ error: null })}>Try again</button>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
