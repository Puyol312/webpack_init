import React from "react";
import { createRoot } from "react-dom/client";

import { Button } from "./button";

class Home extends React.Component<any, any> { 
  constructor(props:any) { 
    super(props);
    this.state = {
      counter: 0,
    };
  }
  tick() { 
    this.setState({
      counter: this.state.counter + 1,
    })
  }
  componentDidMount() { 
    setInterval(() => {
      this.tick();
    }, 1000);
  }
  render() { 
    return (
      <>
        <Button><span style={{ backgroundColor: "red", textAlign: "center" }}>Hola</span> { this.state.counter }</Button>
      </>
    )
  }
}

const root = createRoot(document.getElementById('root')!);

root.render(
<Home></Home>
);