import React, { useState } from "react";
import { useRouter } from "next/router";
// @material-ui/core components
import { makeStyles } from "@material-ui/core/styles";
import IconButton from "@material-ui/core/IconButton";
import Tooltip from "@material-ui/core/Tooltip";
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
import CustomInput from "components/CustomInput/CustomInput.js";
import CardFooter from "components/Card/CardFooter.js";

// Import mock data
import { agencyGroups } from "../../data/mockMasterData";

const styles = {
  cardCategoryWhite: {
    "&,& a,& a:hover,& a:focus": {
      color: "rgba(255,255,255,.62)",
      margin: "0",
      fontSize: "14px",
      marginTop: "0",
      marginBottom: "0",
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
  },
  tableBodyRow: {
    height: "48px",
    color: "inherit",
  },
  primaryTableHeader: {
    background: "linear-gradient(60deg, #ab47bc, #8e24aa)",
    boxShadow:
      "0 12px 20px -10px rgba(156, 39, 176, 0.28), 0 4px 20px 0px rgba(0, 0, 0, 0.12), 0 7px 8px -5px rgba(156, 39, 176, 0.2)",
  },
};

function AgencyGroupsList() {
  const useStyles = makeStyles(styles);
  const classes = useStyles();

  const [groupsList, setGroupsList] = useState(agencyGroups);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: "", description: "" });

  const handleEdit = (group) => {
    setEditingId(group.id);
    setFormData({ name: group.name, description: group.description });
  };

  const handleDelete = (id) => {
    if (window.confirm("คุณต้องการลบข้อมูลนี้หรือไม่?")) {
      setGroupsList(groupsList.filter((group) => group.id !== id));
      alert("ลบข้อมูลเรียบร้อยแล้ว");
    }
  };

  const handleSave = () => {
    if (!formData.name) {
      alert("กรุณากรอกชื่อกลุ่ม");
      return;
    }

    if (editingId) {
      // Update
      setGroupsList(
        groupsList.map((group) =>
          group.id === editingId ? { ...group, ...formData } : group
        )
      );
      alert("อัปเดตข้อมูลเรียบร้อยแล้ว");
    } else {
      // Insert
      const newGroup = {
        id: Math.max(...groupsList.map((g) => g.id)) + 1,
        ...formData,
        createdAt: new Date().toISOString().split("T")[0],
      };
      setGroupsList([...groupsList, newGroup]);
      alert("บันทึกข้อมูลเรียบร้อยแล้ว");
    }

    setEditingId(null);
    setFormData({ name: "", description: "" });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: "", description: "" });
  };

  return (
    <GridContainer>
      <GridItem xs={12} sm={12} md={12}>
        <Card>
          <CardHeader color="primary">
            <h4 className={classes.cardTitleWhite}>Agency Group Management</h4>
            <p className={classes.cardCategoryWhite}>
              จัดการข้อมูลกลุ่มเอเจนซี่ (Agency Groups)
            </p>
          </CardHeader>
          <CardBody>
            {/* Form Section */}
            <Card style={{ marginBottom: "20px" }}>
              <CardBody>
                <GridContainer>
                  <GridItem xs={12} sm={12} md={5}>
                    <CustomInput
                      labelText="ชื่อกลุ่ม *"
                      id="group-name"
                      formControlProps={{ fullWidth: true }}
                      inputProps={{
                        value: formData.name,
                        onChange: (e) =>
                          setFormData({ ...formData, name: e.target.value }),
                      }}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={12} md={5}>
                    <CustomInput
                      labelText="คำอธิบาย"
                      id="group-description"
                      formControlProps={{ fullWidth: true }}
                      inputProps={{
                        value: formData.description,
                        onChange: (e) =>
                          setFormData({
                            ...formData,
                            description: e.target.value,
                          }),
                      }}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={12} md={2}>
                    <div style={{ marginTop: "27px" }}>
                      <Button color="primary" onClick={handleSave}>
                        {editingId ? "อัปเดต" : "เพิ่ม"}
                      </Button>
                      {editingId && (
                        <Button color="default" onClick={handleCancel}>
                          ยกเลิก
                        </Button>
                      )}
                    </div>
                  </GridItem>
                </GridContainer>
              </CardBody>
            </Card>

            {/* Table Section */}
            <div className={classes.tableResponsive}>
              <Table className={classes.table}>
                <TableHead className={classes.primaryTableHeader}>
                  <TableRow className={classes.tableHeadRow}>
                    <TableCell
                      className={
                        classes.tableCell + " " + classes.tableHeadCell
                      }
                    >
                      ชื่อกลุ่ม
                    </TableCell>
                    <TableCell
                      className={
                        classes.tableCell + " " + classes.tableHeadCell
                      }
                    >
                      คำอธิบาย
                    </TableCell>
                    <TableCell
                      className={
                        classes.tableCell + " " + classes.tableHeadCell
                      }
                    >
                      วันที่สร้าง
                    </TableCell>
                    <TableCell
                      className={
                        classes.tableCell + " " + classes.tableHeadCell
                      }
                    >
                      จัดการ
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {groupsList.map((group) => (
                    <TableRow key={group.id} className={classes.tableBodyRow}>
                      <TableCell className={classes.tableCell}>
                        <strong>{group.name}</strong>
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {group.description}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {group.createdAt}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        <Tooltip title="แก้ไข">
                          <IconButton
                            aria-label="Edit"
                            onClick={() => handleEdit(group)}
                            color="primary"
                            size="small"
                          >
                            <Edit />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="ลบ">
                          <IconButton
                            aria-label="Delete"
                            onClick={() => handleDelete(group.id)}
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

AgencyGroupsList.layout = Admin;

export default AgencyGroupsList;

