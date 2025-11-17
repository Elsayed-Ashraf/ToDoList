import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import OutlinedInput from "@mui/material/OutlinedInput";
import { useEffect, useState } from "react";
import uuid4 from "uuid4";

export default function Addtodo({ lists,setlists,sethandlelists }) {
  useEffect(() => {
    const updatedlists = JSON.parse(localStorage.getItem("lists")) ?? [];
    setlists(updatedlists);
    sethandlelists(updatedlists);
    // this command for me to learn .this setlists here like []
  }, [sethandlelists,setlists]);

  const [input, setinput] = useState("");

  function Handlesetlist() {
    const uodatedlist = [
      ...lists,
      {
        id: uuid4(),
        title: input,
        details: "this is new book",
        iscompleted: false,
      },
    ];
    setlists(uodatedlist);
    sethandlelists(uodatedlist);
    localStorage.setItem("lists", JSON.stringify(uodatedlist));

 
    console.log(uodatedlist);
    setinput("");
  }
     

  return (
    <>
      <Grid container spacing={2} sx={{ margin: 5, padding: 1 }}>
        <Grid size={4}>
          <Button
            onClick={Handlesetlist}
            sx={{ width: "100%", height: "100%" }}
            variant="outlined"
            disabled={input==''}
          >
            اضافه
          </Button>
        </Grid>
        <Grid size={8}>
          <OutlinedInput
            onChange={(event) => setinput(event.target.value)}
            value={input}
            sx={{ width: "100%" }}
          />
        </Grid>
      </Grid>
    </>
  );
}
