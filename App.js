const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "Namaste React"),
    React.createElement("h2", {}, "How are you?"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "Namaste React to all"),
    React.createElement("h2", {}, "How are you today?"),
  ]),
]);
console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent); // this render will replace
//  the content of root element(if anything is already present)
//  with the content of parent element.(what we wrote here )
