"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [count, setCount] = useState(0);
  // useEffect(() => {
  //   setCount(count + 1);
  // }, [count]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <p>Count: {count} </p>
      <Button
        className="m-10"
        onClick={() => {
          setCount(count + 1);
        }}
      >
        add
      </Button>
    </div>
  );
}
