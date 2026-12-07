
const Counter = ({ decrement, increment, count, heading }) => {
  return (
    <div
      style={{
        margin: "20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px"
      }}
    >
      <h1>{heading}</h1>

      <div>
        <button onClick={decrement}>-</button>

        <span style={{ margin: "0 10px" }}>{count}</span>

        <button onClick={increment}>+</button>
      </div>
    </div>
  );
};

export default Counter;
