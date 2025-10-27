import React, { Component } from "react";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isExpand: false,
    };
  }

  handleToggle = () => {
    this.setState({
      isExpand: !this.state.isExpand,
    });
  };

  render() {
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "100px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <h2>Conditional Rendering</h2>

        {!this.state.isExpand ? (
          <button onClick={this.handleToggle}>Xem giới thiệu</button>
        ) : (
          <>
            <button onClick={this.handleToggle}>Đóng giới thiệu</button>
            <div>
              <h3>Giới thiệu ReactJS</h3>
              <p>
                React là thư viện JavaScript dùng để xây dựng giao diện người
                dùng. Nó giúp quản lý UI hiệu quả và tái sử dụng component dễ
                dàng.
              </p>
            </div>
          </>
        )}
      </div>
    );
  }
}

export default App;