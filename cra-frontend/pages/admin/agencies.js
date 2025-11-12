import React, { useState } from "react";
import { useRouter } from "next/router";
// @material-ui/core components
import { makeStyles } from "@material-ui/core/styles";
import IconButton from "@material-ui/core/IconButton";
import Tooltip from "@material-ui/core/Tooltip";
import Chip from "@material-ui/core/Chip";
// @material-ui/icons
import Edit from "@material-ui/icons/Edit";
import Delete from "@material-ui/icons/Delete";
import Add from "@material-ui/icons/Add";
// layout for this page
import Admin from "layouts/Admin.js";
// core components
import GridItem from "components/Grid/GridItem.js";
import GridContainer from "components/Grid/GridContainer.js";
import Table from "@material-ui/core/Table";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import Card from "components/Card/Card.js";
import CardHeader from "components/Card/CardHeader.js";
import CardBody from "components/Card/CardBody.js";
import Button from "components/CustomButtons/Button.js";

// Import mock data
import { agencies } from "../../data/mockMasterData";

const styles = {
  cardCategoryWhite: {
    "&,& a,& a:hover,& a:focus": {
      color: "rgba(255,255,255,.62)",
      margin: "0",
      fontSize: "14px",
      marginTop: "0",
      marginBottom: "0",
    },
    "& a,& a:hover,& a:focus": {
      color: "#FFFFFF",
    },
  },
  cardTitleWhite: {
    color: "#FFFFFF",
    marginTop: "0px",
    minHeight: "auto",
    fontWeight: "300",
    fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
    marginBottom: "3px",
    textDecoration: "none",
  },
  addButton: {
    float: "right",
    marginTop: "-10px",
  },
  tableResponsive: {
    width: "100%",
    overflowX: "auto",
  },
  table: {
    marginBottom: "0",
    width: "100%",
    maxWidth: "100%",
    backgroundColor: "transparent",
    borderSpacing: "0",
    borderCollapse: "collapse",
  },
  tableHeadCell: {
    color: "inherit",
    fontSize: "1em",
    fontWeight: "500",
  },
  tableCell: {
    lineHeight: "1.42857143",
    padding: "12px 8px",
    verticalAlign: "middle",
    fontSize: "0.8125rem",
  },
  tableHeadRow: {
    height: "56px",
    color: "inherit",
    display: "table-row",
    outline: "none",
    verticalAlign: "middle",
  },
  tableBodyRow: {
    height: "48px",
    color: "inherit",
    display: "table-row",
    outline: "none",
    verticalAlign: "middle",
  },
  primaryTableHeader: {
    background: "linear-gradient(60deg, #ab47bc, #8e24aa)",
    boxShadow:
      "0 12px 20px -10px rgba(156, 39, 176, 0.28), 0 4px 20px 0px rgba(0, 0, 0, 0.12), 0 7px 8px -5px rgba(156, 39, 176, 0.2)",
  },
};

function AgenciesList() {
  const useStyles = makeStyles(styles);
  const classes = useStyles();
  const router = useRouter();

  // State สำหรับเก็บข้อมูล agencies
  const [agenciesList, setAgenciesList] = useState(agencies);

  // ฟังก์ชันสำหรับไปหน้า Add New
  const handleAddNew = () => {
    router.push("/admin/agency-form");
  };

  // ฟังก์ชันสำหรับไปหน้า Edit
  const handleEdit = (id) => {
    router.push(`/admin/agency-form?id=${id}`);
  };

  // ฟังก์ชันสำหรับลบข้อมูล
  const handleDelete = (id) => {
    if (window.confirm("คุณต้องการลบข้อมูล Agency นี้หรือไม่?")) {
      setAgenciesList(agenciesList.filter((agency) => agency.id !== id));
      alert("ลบข้อมูลเรียบร้อยแล้ว");
    }
  };

  return (
    <GridContainer>
      <GridItem xs={12} sm={12} md={12}>
        <Card>
          <CardHeader color="primary">
            <h4 className={classes.cardTitleWhite}>
              Agency Management
              <Button
                color="white"
                aria-label="add"
                justIcon
                round
                className={classes.addButton}
                onClick={handleAddNew}
              >
                <Add />
              </Button>
            </h4>
            <p className={classes.cardCategoryWhite}>
              จัดการข้อมูลเอเจนซี่ (Agencies)
            </p>
          </CardHeader>
          <CardBody>
            <div className={classes.tableResponsive}>
              <Table className={classes.table}>
                <TableHead className={classes.primaryTableHeader}>
                  <TableRow className={classes.tableHeadRow}>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      ชื่อเอเจนซี่
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      กลุ่ม
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      ผู้ติดต่อ
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      อีเมล
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      เบอร์โทร
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      สถานะ
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      จัดการ
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {agenciesList.map((agency) => (
                    <TableRow key={agency.id} className={classes.tableBodyRow}>
                      <TableCell className={classes.tableCell}>
                        <strong>{agency.name}</strong>
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {agency.groupName}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {agency.contactPerson}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {agency.email}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {agency.phone}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        <Chip
                          label={agency.status}
                          color={agency.status === "Active" ? "primary" : "default"}
                          size="small"
                        />
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        <Tooltip title="แก้ไข">
                          <IconButton
                            aria-label="Edit"
                            onClick={() => handleEdit(agency.id)}
                            color="primary"
                            size="small"
                          >
                            <Edit />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="ลบ">
                          <IconButton
                            aria-label="Delete"
                            onClick={() => handleDelete(agency.id)}
                            color="secondary"
                            size="small"
                          >
                            <Delete />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardBody>
        </Card>
      </GridItem>
    </GridContainer>
  );
}

AgenciesList.layout = Admin;

export default AgenciesList;

