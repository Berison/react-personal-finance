import { NavItem } from "./NavItem";

export function NavMenu() {
  const navData = [
    {
      navTo: "/",
      title: "Home page",
    },
    {
      navTo: "about",
      title: "About page",
    },
  ];

  return (
    <nav className="flex p-4 gap-2.5">
      {navData.map((item) => {
        return (
          <NavItem key={item.title} navTo={item.navTo} title={item.title} />
        );
      })}
    </nav>
  );
}
