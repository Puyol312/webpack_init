import React from "react";
import ReactDOM from "react-dom";

class Button extends React.Component<any> { 
  render() { 
    return (
      <button style={{ backgroundColor: 'aqua' }}>
      {
        this.props.children
      }
      </button>
    );
  }
}

export { Button }