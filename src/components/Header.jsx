import React from "react";
import MenuIcon from "@mui/icons-material/Menu";
import { IconButton, TextField } from "@mui/material";
import { Person, Search } from "@mui/icons-material";

const Header = () => {
  return (
    <>
      <div className="grid grid-flow-col g-2 p-3 shadow-lg ">
        <div className="flex gap-3">
          <IconButton>
            <MenuIcon />
          </IconButton>

          <img
            src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"
            alt="YouTube"
            style={{ width: "120px", background: "white" }}
          />
        </div>
        <div className="flex items-center">
          <TextField
            type="text"
            placeholder="Search"
            variant="outlined"
            size="small"
            sx={{
              width: {
                xs: "200px",
                sm: "300px",
                md: "400px",
                lg: "500px",
              },

              "& .MuiOutlinedInput-root": {
                borderRadius: "20px 0 0 20px",
              },
            }}
          />

          <IconButton
            sx={{
              border: "1px solid #ccc",
              borderRadius: "0 20px 20px 0",
              height: "40px",
              background:"lightgray"
            }}
          >
            <Search />
          </IconButton>
        </div>
        <div>
          <Person />
        </div>
      </div>
    </>
  );
};

export default Header;
