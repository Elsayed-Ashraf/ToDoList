import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import Cardlist from "./cardlist";
import { useState } from "react";
// import Container from "@mui/material/Container";
import uuid4 from "uuid4";
import Addtodo from "./addtodo";

let initiallists = [
  {
    id: uuid4(),
    title: "الكتاب الاول",

    details: "this is main first book",
    iscompleted: false,
  },
  {
    id: uuid4(),
    title: "الكتاب الثانى",

    details: "this is main second book",
    iscompleted: false,
  },
  {
    id: uuid4(),
    title: "الكتاب الثالث",

    details: "this is main third book",
    iscompleted: false,
  },
  {
    id: uuid4(),
    title: "الكتاب الرابع",
    details: "this is main fourth book",

    iscompleted: false,
  },
];
//   let a;
export default function Todolist() {
  const [lists, setlists] = useState(initiallists);
  const [handlelists, sethandlelists] = useState([]);

  function completed() {
    let complete = lists.filter((el) => el.iscompleted);
    console.log(complete);
    sethandlelists(complete);
  }

  function notcompleted() {
    let notcomplete = lists.filter((el) => !el.iscompleted);
    console.log(notcomplete);
    sethandlelists(notcomplete);
  }

  function all() {
    let all = lists.filter((el) => el);
    console.log(all);
    sethandlelists(all);
  }

  let listlsx = handlelists.map((element) => (
    <Cardlist
      key={element.id}
      lists={lists}
      setlists={setlists}
      element={element}
      sethandlelists={sethandlelists}
    />
  ));

  return (
    <>
      <div
        className="todolist"
        style={{
          width: "600px",
          backgroundColor: "#f9f9f9",
          margin: "auto",
          textAlign: "center",
        }}
      >
        <h1 style={{ color: "black" }}>مهامى</h1>
        <ButtonGroup variant="outlined" aria-label="Basic button group">
          <Button onClick={notcompleted}>غير المنجز</Button>
          <Button onClick={completed}>المنجز</Button>
          <Button onClick={all}>الكل</Button>
          {/* <Button onClick={notcompleted}>غير المنجز</Button>
          <Button onClick={completed}>المنجز</Button>
          <Button onClick={all}>الكل</Button> */}
        </ButtonGroup>
        {listlsx}
        <Addtodo
          lists={lists}
          setlists={setlists}
          sethandlelists={sethandlelists}
        />
      </div>
    </>
  );
}
