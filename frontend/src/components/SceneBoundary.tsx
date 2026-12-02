import { Component, type ReactNode } from "react";

/**
 * Keeps a WebGL failure inside the figure instead of taking the page down.
 * R3F throws during render when a context cannot be created, so the section
 * needs its own boundary above <Canvas>.
 */
export default class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
