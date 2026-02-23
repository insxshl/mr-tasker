import React from "react";

const Header = ({ data }) => {
  return (
    <div style={{
      marginBottom: "20px"
    }}>
      <h2>Hello {data?.firstName}</h2>
    </div>
  )
}

export default Header
