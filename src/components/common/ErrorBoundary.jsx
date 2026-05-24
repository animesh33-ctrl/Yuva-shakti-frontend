import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-screen flex items-center justify-center bg-[var(--surface)] text-[var(--text-primary)]">
          <div className="text-center">
            <h1 className="text-5xl font-black text-[var(--semantic-danger)]">
              Something went wrong
            </h1>

            <p className="text-[var(--text-secondary)] mt-5">
              Please refresh the page
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
