import React, { useState } from "react";
// @material-ui/core components
import { makeStyles } from "@material-ui/core/styles";
import IconButton from "@material-ui/core/IconButton";
import Tooltip from "@material-ui/core/Tooltip";
import Chip from "@material-ui/core/Chip";
// @material-ui/icons
import Edit from "@material-ui/icons/Edit";
import Delete from "@material-ui/icons/Delete";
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

// Import mock data
import { roomTypes } from "../../data/mockMasterData";

const styles = {
  cardCategoryWhite: {
    color: "rgba(255,255,255,.62)",
    margin: "0",
    fontSize: "14px",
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
  primaryTableHeader: {
    background: "linear-gradient(60deg, #ab47bc, #8e24aa)",
    boxShadow:
      "0 12px 20px -10px rgba(156, 39, 176, 0.28), 0 4px 20px 0px rgba(0, 0, 0, 0.12), 0 7px 8px -5px rgba(156, 39, 176, 0.2)",
  },
};

function RoomTypesList() {
  const useStyles = makeStyles(styles);
  const classes = useStyles();

  const [roomTypesList, setRoomTypesList] = useState(roomTypes);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    capacity: "",
    size: "",
    basePrice: "",
  });

  const handleEdit = (roomType) => {
    setEditingId(roomType.id);
    setFormData({
      name: roomType.name,
      description: roomType.description,
      capacity: roomType.capacity,
      size: roomType.size,
      basePrice: roomType.basePrice,
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("คุณต้องการลบข้อมูลนี้หรือไม่?")) {
      setRoomTypesList(roomTypesList.filter((rt) => rt.id !== id));
      alert("ลบข้อมูลเรียบร้อยแล้ว");
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.basePrice) {
      alert("กรุณากรอกชื่อห้องและราคาพื้นฐาน");
      return;
    }

    if (editingId) {
      setRoomTypesList(
        roomTypesList.map((rt) =>
          rt.id === editingId ? { ...rt, ...formData } : rt
        )
      );
      alert("อัปเดตข้อมูลเรียบร้อยแล้ว");
    } else {
      const newRoomType = {
        id: Math.max(...roomTypesList.map((rt) => rt.id)) + 1,
        ...formData,
        amenities: "ระบุสิ่งอำนวยความสะดวก",
        status: "Active",
      };
      setRoomTypesList([...roomTypesList, newRoomType]);
      alert("บันทึกข้อมูลเรียบร้อยแล้ว");
    }

    setEditingId(null);
    setFormData({ name: "", description: "", capacity: "", size: "", basePrice: "" });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: "", description: "", capacity: "", size: "", basePrice: "" });
  };

  return (
    <GridContainer>
      <GridItem xs={12} sm={12} md={12}>
        <Card>
          <CardHeader color="primary">
            <h4 className={classes.cardTitleWhite}>Room Type Management</h4>
            <p className={classes.cardCategoryWhite}>
              จัดการข้อมูลประเภทห้องพัก (Room Types)
            </p>
          </CardHeader>
          <CardBody>
            {/* Form Section */}
            <Card style={{ marginBottom: "20px" }}>
              <CardBody>
                <GridContainer>
                  <GridItem xs={12} sm={6} md={3}>
                    <CustomInput
                      labelText="ชื่อประเภทห้อง *"
                      id="room-name"
                      formControlProps={{ fullWidth: true }}
                      inputProps={{
                        value: formData.name,
                        onChange: (e) =>
                          setFormData({ ...formData, name: e.target.value }),
                      }}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={6} md={3}>
                    <CustomInput
                      labelText="คำอธิบาย"
                      id="room-description"
                      formControlProps={{ fullWidth: true }}
                      inputProps={{
                        value: formData.description,
                        onChange: (e) =>
                          setFormData({ ...formData, description: e.target.value }),
                      }}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={4} md={2}>
                    <CustomInput
                      labelText="จำนวนคน"
                      id="capacity"
                      formControlProps={{ fullWidth: true }}
                      inputProps={{
                        type: "number",
                        value: formData.capacity,
                        onChange: (e) =>
                          setFormData({ ...formData, capacity: e.target.value }),
                      }}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={4} md={2}>
                    <CustomInput
                      labelText="ขนาด (ตร.ม.)"
                      id="size"
                      formControlProps={{ fullWidth: true }}
                      inputProps={{
                        value: formData.size,
                        onChange: (e) =>
                          setFormData({ ...formData, size: e.target.value }),
                      }}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={4} md={2}>
                    <CustomInput
                      labelText="ราคาพื้นฐาน *"
                      id="base-price"
                      formControlProps={{ fullWidth: true }}
                      inputProps={{
                        type: "number",
                        value: formData.basePrice,
                        onChange: (e) =>
                          setFormData({ ...formData, basePrice: e.target.value }),
                      }}
                    />
                  </GridItem>
                </GridContainer>
                <GridContainer>
                  <GridItem xs={12}>
                    <Button color="primary" onClick={handleSave}>
                      {editingId ? "อัปเดต" : "เพิ่ม"}
                    </Button>
                    {editingId && (
                      <Button color="default" onClick={handleCancel}>
                        ยกเลิก
                      </Button>
                    )}
                  </GridItem>
                </GridContainer>
              </CardBody>
            </Card>

            {/* Table Section */}
            <div className={classes.tableResponsive}>
              <Table className={classes.table}>
                <TableHead className={classes.primaryTableHeader}>
                  <TableRow>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      ชื่อประเภทห้อง
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      คำอธิบาย
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      จำนวนคน
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      ขนาด
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      ราคาพื้นฐาน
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
                  {roomTypesList.map((roomType) => (
                    <TableRow key={roomType.id}>
                      <TableCell className={classes.tableCell}>
                        <strong>{roomType.name}</strong>
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {roomType.description}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {roomType.capacity} คน
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {roomType.size}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        ฿{roomType.basePrice?.toLocaleString()}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        <Chip
                          label={roomType.status}
                          color="primary"
                          size="small"
                        />
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        <Tooltip title="แก้ไข">
                          <IconButton
                            onClick={() => handleEdit(roomType)}
                            color="primary"
                            size="small"
                          >
                            <Edit />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="ลบ">
                          <IconButton
                            onClick={() => handleDelete(roomType.id)}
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

RoomTypesList.layout = Admin;

export default RoomTypesList;

