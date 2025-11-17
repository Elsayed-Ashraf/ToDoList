// import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
// import CardActions from '@mui/material/CardActions';
// import CardContent from "@mui/material/CardContent";
// import Button from '@mui/material/Button';
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import DoneIcon from "@mui/icons-material/Done";
import CreateIcon from "@mui/icons-material/Create";
// dialog
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import { useState } from "react";

export default function Cardlist({ lists, setlists, element,sethandlelists }) {
  const [dialog, setdialog] = useState(false);
  const [dialogupdate, setdialogupdate] = useState(false);
  const [titledialog, settitledialog] = useState("");
  const [detailsdialog, setdetailsdialog] = useState("");

  function Handlecompleted() {
    const newlists = lists.map((list) =>
      list.id === element.id
        ? { ...list, iscompleted: !list.iscompleted } // عكس القيمة
        : list
    );
    setlists(newlists);
    sethandlelists(newlists)
   
    
    localStorage.setItem("lists", JSON.stringify(newlists));
  }
  // console.log(valuecomplete);

  function handletitledialog() {
    settitledialog(event.target.value);
  }
  function handledetailsdialog() {
    setdetailsdialog(event.target.value);
  }
  function Handleclose() {
    setdialog(false);
  }
  function Handledialogopen() {
    setdialog(true);
  }
  function Handledialogupdateopen() {
    setdialogupdate(true);
    settitledialog(element.title);
    setdetailsdialog(element.details);
  }
  function Handlecloseupdate() {
    setdialogupdate(false);
  }

  function Handledeleteitem() {
    const newlists = lists.filter((list) => list.id != element.id);
    setlists(newlists);
    sethandlelists(newlists);
    // console.log(newlists)

    localStorage.setItem("lists", JSON.stringify(newlists));
  }

  // sdfghjklfghj;
  function Handleupdateitem() {
    // alert("jgjjggjv");
    const newlists = lists.map((list) =>
      list.id == element.id
        ? {
            ...list,
            title: titledialog.trim() != "" ? titledialog : list.title,
            details: detailsdialog.trim() != "" ? detailsdialog : list.details,
          }
        : list
    );
    // setlists(newlists);
      sethandlelists(newlists);
    localStorage.setItem("lists", JSON.stringify(newlists));
    setdialogupdate(false);
  }
//   console.log(element.iscompleted)

  return (
    <>
      <Card
        className="cardlist"
        sx={{ background: "blue", margin: 5, direction: "rtl", color: "white" }}
      >
        <Grid container spacing={2}>
          <Grid size={8}>
            <Typography
              className="text"
              sx={{ color: "white", fontSize: 22, margin: 0.6 }}
            >
              {element.title}
            </Typography>
            <div> {element.details}</div>
          </Grid>
          <Grid size={4}>
            <Typography component="div">
              <Stack direction="row">
                <Avatar onClick={Handledialogupdateopen} className="avatar">
                  <CreateIcon />
                </Avatar>
                <Avatar
                  sx={{
                    background: element.iscompleted ? "#62ea4df5" : "white",
                    color: element.iscompleted ? "white" : "#62ea4df5",
                  }}
                  onClick={Handlecompleted}
                  className=" avatar"
                >
                  <DoneIcon />
                </Avatar>
                <Avatar onClick={Handledialogopen} className="avatar delete">
                  <DeleteOutlineOutlinedIcon />
                </Avatar>
              </Stack>
            </Typography>
          </Grid>
        </Grid>
      </Card>
      {/* start dialog delete */}
      <Dialog
        style={{ direction: "rtl" }}
        open={dialog}
        onClose={Handleclose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title"></DialogTitle>
        <DialogContent>
          <DialogContentText
            style={{ fontSize: "17px", color: "black" }}
            id="alert-dialog-description"
          >
            .هل انت متاكد من الحذف ؟ اذا قمت بالحذف سبتم الجذف نهاىيا
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={Handleclose}>اغلاق</Button>
          <Button onClick={Handledeleteitem} autoFocus>
            نعم قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>
      {/* end dialog delete */}

      {/* start dialog update */}
      <Dialog
        style={{ direction: "rtl" }}
        open={dialogupdate}
        onClose={Handlecloseupdate}
      >
        <DialogTitle>تعديل</DialogTitle>
        <DialogContent>
          <form id="subscription-form">
            <TextField
              value={titledialog}
              onChange={handletitledialog}
              autoFocus
              margin="dense"
              id="name"
              label="title"
              type="text"
              fullWidth
              variant="standard"
            />
            <TextField
              value={detailsdialog}
              onChange={handledetailsdialog}
              autoFocus
              margin="dense"
              id="name"
              label="details"
              type="text"
              fullWidth
              variant="standard"
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={Handlecloseupdate}>الغاء</Button>
          <Button onClick={Handleupdateitem} form="subscription-form">
            موافق
          </Button>
        </DialogActions>
      </Dialog>

      {/* end dialog update */}
    </>
  );
}
{
  /* <CardContent>
  <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
    Word of the Day
  </Typography>

  <Typography variant="body2">well meaning and kindly.</Typography>
</CardContent>; */
}
