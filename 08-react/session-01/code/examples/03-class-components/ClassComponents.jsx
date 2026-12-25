// Class components: the older way to write components. Still in many codebases, and still the only way to write an
// error boundary (tab 6).
import { Component, useState } from "react";
import { formatEGP } from "../../src/data/products.js";

// A class component with props only: render() returns the JSX, props live on this.props
export class ClassProductCard extends Component {
  render() {
    const { product } = this.props;
    return (
      <article className="card">
        <h3 className="h6">{product.name}</h3>
        <p className="price">{formatEGP(product.price)}</p>
      </article>
    );
  }
}

// A class component with state: this.state and this.setState (class fields, so no constructor needed)
export class ClassCounter extends Component {
  state = { count: 0 };

  increment = () => {
    // The updater form: React may batch updates, so base the new state on the previous one
    this.setState((prev) => ({ count: prev.count + 1 }));
  };

  render() {
    return <button type="button" onClick={this.increment}>Class: clicked {this.state.count} times</button>;
  }
}

// The same component written the very old way: a constructor, super(props) and bind
export class OldStyleCounter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    this.handleClick = this.handleClick.bind(this); // without bind, "this" is undefined in the handler
  }
  handleClick() {
    this.setState((prev) => ({ count: prev.count + 1 }));
  }
  render() {
    return <button type="button" onClick={this.handleClick}>Old style: clicked {this.state.count} times</button>;
  }
}

// And as a function component with the useState hook: what you write today
export function FunctionCounter() {
  const [count, setCount] = useState(0);
  return <button type="button" onClick={() => setCount((c) => c + 1)}>Function: clicked {count} times</button>;
}
