import { Outlet } from "react-router";
import { NavMenu } from "../shared/ui/NavMenu/NavMenu";

export function Root() {
  return (
    <>
      <NavMenu />
      <main className="p-4">
        <Outlet />
      </main>
    </>
  );
}
