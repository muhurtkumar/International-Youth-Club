import { Component } from "react";
export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed
      ? <div className="p-6 text-center text-sm text-neutral-500">Something went wrong here. Please refresh.</div>
      : this.props.children;
  }
}