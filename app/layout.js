import SideBar from "./components/SideBar";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
            <SideBar />
            <main>{children}</main>
      </body>
    </html>
  );
}