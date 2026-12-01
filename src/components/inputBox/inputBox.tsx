"use client";

import React, { useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const InputBox: React.FC<{ error: any }> = (props) => {
  const [visibility, setVisibility] = useState<boolean>(false);

  return (
    <div className="mt-10 w-full">
      <div className="flex relative w-full">
        <input
          type="text"
          placeholder=""
          name="username"
          aria-label="Username"
          className="login-input max-w-full"
        />
        <span className="pointer-events-none">USERNAME</span>
      </div>
      <div className="flex-col relative w-full">
        <input
          type={visibility ? "text" : "password"}
          placeholder=""
          name="password"
          aria-label="Password"
          className="login-input !mb-2 max-w-full"
        />
        <span className="pointer-events-none">PASSWORD</span>
        <span
          onClick={() => setVisibility(!visibility)}
          className="cursor-pointer absolute top-[1.37rem] right-3 text-neutral-700 border-l border-neutral-700 pl-1"
        >
          {visibility ? <VisibilityOffIcon /> : <VisibilityIcon />}
        </span>
        {props.error ? (
          <div className="mx-1 mb-2 text-xs text-red-400" aria-live="polite">
            Incorrect username or password.
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default InputBox;
