"use client"
import Image from "next/image";
import logo from "../../../../assets/pngs/Group 1.png";
import InputBox from "@/components/inputBox/inputBox";
import { useState } from "react";
import { loginAction } from "@/utils/(auth)/loginAction";

const Login = () => {
  const [error, setError] = useState<boolean>(false)
  const action = async (formData: FormData) => {
    const result = await loginAction(formData); 
    if (result.success) {
      setError(false); 
    } else {
      setError(true); 
    }
  };

  return (
    <>
      <form
        action={action}
        className="w-[90vw] sm:w-auto absolute center flex flex-col items-center border border-dashed rounded-md py-10 px-6"
      >
        <Image alt="logo" src={logo} width={80} height={80} />
        <div className="text-3xl font-serif">Studio</div>
        <InputBox error={error}/>
        <button
          type="submit"
          className="mt-5 w-full rounded-md bg-paper py-3 text-ink transition-transform duration-200 active:scale-[.98]"
        >
          Login
        </button>
      </form>
    </>
  );
};

export default Login;
