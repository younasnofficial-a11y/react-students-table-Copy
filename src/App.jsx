// import { useState } from "react";
// import Counter from "./components/Counter";

// function App() {
//   const [count1, setCount1] = useState(0);
//   const [count2, setCount2] = useState(0);

//   const increment1 = () => {
//     if (count1 < 10) {
//       setCount1(count1 + 1);
//     }
//   };

//   const decrement1 = () => {
//     if (count1 > 0) {
//       setCount1(count1 - 1);
//     }
//   };

//   const increment2 = () => {
//     if (count2 < 10) {
//       setCount2(count2 + 1);
//     }
//   };

//   const decrement2 = () => {
//     if (count2 > 0) {
//       setCount2(count2 - 1);
//     }
//   };

//   return (
//     <div>
//       <Counter
//         heading="Counter 1"
//         count={count1}
//         increment={increment1}
//         decrement={decrement1}
//       />

//       <Counter
//         heading="Counter 2"
//         count={count2}
//         increment={increment2}
//         decrement={decrement2}
//       />
//     </div>
//   );
// }

// export default App;




import { useState } from "react";
import "./App.css";

const initialStudents = [
  { id: 1, name: "Muhazzib", batch: "22", isActive: true },
  { id: 2, name: "Bilal", batch: "23", isActive: false },
  { id: 3, name: "Younas", batch: "", isActive: true },
  { id: 4, name: "Ali", batch: "24", isActive: false },
  { id: 5, name: "Ahmed", batch: "", isActive: true },
];

const App = () => {
  const [students, setStudents] = useState(initialStudents);

  const handleStatusChange = (id, status) => {
    setStudents(
      students.map((student) =>
        student.id === id
          ? { ...student, isActive: status === "Active" }
          : student
      )
    );
  };

  return (
    <main
      style={{
        padding: "40px 20px",
        fontFamily: "Segoe UI, Arial, sans-serif",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "28px",
          fontWeight: "600",
          color: "#263238",
          marginBottom: "25px",
        }}
      >
        Students Table
      </h2>

      <table
        style={{
          width: "80%",
          margin: "auto",
          borderCollapse: "collapse",
          textAlign: "center",
          fontSize: "16px",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#dbeafe" }}>
            {["Name", "Batch", "Status"].map((heading) => (
              <th
                key={heading}
                style={{
                  border: "1px solid #94a3b8",
                  padding: "14px",
                  color: "#1e3a8a",
                  fontWeight: "900",
                }}
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {students.map(({ id, name, batch, isActive }) => (
            <tr
              key={id}
              style={{
                backgroundColor: isActive ? "green" : "red",
                color: "white",
              }}
            >
              <td style={{ border: "1px solid #ddd", padding: "14px" }}>
                {name}
              </td>

              <td style={{ border: "1px solid #ddd", padding: "14px" }}>
                {batch || "22"}
              </td>

              <td style={{ border: "1px solid #ddd", padding: "14px" }}>
                <select
                  value={isActive ? "Active" : "Deactive"}
                  onChange={(e) =>
                    handleStatusChange(id, e.target.value)
                  }
                  style={{
                    padding: "7px 14px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    fontSize: "14px",
                    fontFamily: "Segoe UI, Arial, sans-serif",
                    cursor: "pointer",
                    outline: "none",
                    backgroundColor: "white",
                    color: "#222",
                  }}
                >
                  <option value="Active">Active</option>
                  <option value="Deactive">Deactive</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
};

export default App;

