// Task 03: class components and lifecycle methods.   npm run task tasks/03-class-lifecycle
import { Component } from "react";

/**
 * <Countdown seconds={65} onFinish={…} />   A flash-sale timer, as a CLASS component.
 *   render: <p role="timer">Offer ends in 01:05</p>   (mm:ss, two digits each); at 0: <p role="timer">Offer ended</p>
 *   componentDidMount: start a 1-second interval that takes 1 off the remaining time
 *   componentDidUpdate: if the `seconds` prop changed, start again from the new value
 *   componentWillUnmount: clear the interval
 *   When it reaches 0: stop the interval and call onFinish() exactly once.
 * Tip: use the updater form, this.setState((s) => …, callback), and check for the end in the callback.
 */
export class Countdown extends Component {
  // TODO
  render() {
    return null;
  }
}

/**
 * <ErrorBoundary fallback={…} onError={…}> children </ErrorBoundary>
 *   No error: render the children.
 *   After an error in a child: call onError(error) (if given) and render `fallback` if given, otherwise:
 *     <div role="alert"><p>Something went wrong.</p><button type="button">Try again</button></div>
 *   "Try again" clears the error and renders the children again.
 * Use static getDerivedStateFromError and componentDidCatch.
 */
export class ErrorBoundary extends Component {
  // TODO
  render() {
    return this.props.children;
  }
}
