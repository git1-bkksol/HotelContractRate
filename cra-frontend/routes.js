/*!

=========================================================
* * NextJS Material Dashboard v1.1.0 based on Material Dashboard React v1.9.0
=========================================================

* Product Page: https://www.creative-tim.com/product/nextjs-material-dashboard
* Copyright 2021 Creative Tim (https://www.creative-tim.com)
* Licensed under MIT (https://github.com/creativetimofficial/nextjs-material-dashboard/blob/master/LICENSE.md)

* Coded by Creative Tim

=========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

*/
// @material-ui/icons
import Description from "@material-ui/icons/Description";
import Business from "@material-ui/icons/Business";
import Group from "@material-ui/icons/Group";
import Hotel from "@material-ui/icons/Hotel";
import CalendarToday from "@material-ui/icons/CalendarToday";

const dashboardRoutes = [
  {
    path: "/contracts",
    name: "Contracts",
    rtlName: "สัญญา",
    icon: Description,
    layout: "/admin",
  },
  {
    path: "/agencies",
    name: "Agencies",
    rtlName: "เอเจนซี่",
    icon: Business,
    layout: "/admin",
  },
  {
    path: "/agency-groups",
    name: "Agency Groups",
    rtlName: "กลุ่มเอเจนซี่",
    icon: Group,
    layout: "/admin",
  },
  {
    path: "/room-types",
    name: "Room Types",
    rtlName: "ประเภทห้องพัก",
    icon: Hotel,
    layout: "/admin",
  },
  {
    path: "/seasons",
    name: "Seasons",
    rtlName: "ฤดูกาล",
    icon: CalendarToday,
    layout: "/admin",
  },
];

export default dashboardRoutes;