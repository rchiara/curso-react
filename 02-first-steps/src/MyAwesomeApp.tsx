import type { CSSProperties } from "react";

const firstName = "Robert";
const lastName = "Chiara";

const favoriteGames = ["Elden Ring", "Smash", "Metal Gear"];
const isActive = true;

const address = {
  zipCode: "ABC-123",
  country: "Canadá",
};

export const MyAwesomeApp = () => {
  const myStyles: CSSProperties = {
    backgroundColor: "red",
    borderRadius: 20,
    padding: 10,
    marginTop: 30,
  };

  return (
    <>
      <h1>{firstName}</h1>
      <h3>{lastName}</h3>
      <p>{favoriteGames.join(", ")}</p>
      <p>{2 + 2}</p>
      <h1>{isActive ? "Activo" : "No activo"}</h1>

      <p style={myStyles}>{JSON.stringify(address)}</p>
    </>
  );
};
// export function MyAwesomeApp() {
//   return (
//     <>
//       <h1>Robert</h1>
//       <h3>Chiara</h3>
//     </>
//   );
// }
