import { SideTopBar } from "@/widgets"
import { Outlet } from "react-router-dom"

const RootLayout = () => {
  return (
    <>
      {/* <SideTopBar /> */}
      <Outlet />
    </>
  )
}

export default RootLayout

