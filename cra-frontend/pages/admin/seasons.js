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
import { seasons } from "../../data/mockMasterData";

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

function SeasonsList() {
  const useStyles = makeStyles(styles);
  const classes = useStyles();

  const [seasonsList, setSeasonsList] = useState(seasons);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    multiplier: "",
  });

  const handleEdit = (season) => {
    setEditingId(season.id);
    setFormData({
      name: season.name,
      description: season.description,
      startDate: season.startDate,
      endDate: season.endDate,
      multiplier: season.multiplier,
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("คุณต้องการลบข้อมูลนี้หรือไม่?")) {
      setSeasonsList(seasonsList.filter((s) => s.id !== id));
      alert("ลบข้อมูลเรียบร้อยแล้ว");
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.startDate || !formData.endDate) {
      alert("กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน");
      return;
    }

    if (editingId) {
      setSeasonsList(
        seasonsList.map((s) =>
          s.id === editingId ? { ...s, ...formData } : s
        )
      );
      alert("อัปเดตข้อมูลเรียบร้อยแล้ว");
    } else {
      const newSeason = {
        id: Math.max(...seasonsList.map((s) => s.id)) + 1,
        ...formData,
        status: "Active",
      };
      setSeasonsList([...seasonsList, newSeason]);
      alert("บันทึกข้อมูลเรียบร้อยแล้ว");
    }

    setEditingId(null);
    setFormData({ name: "", description: "", startDate: "", endDate: "", multiplier: "" });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: "", description: "", startDate: "", endDate: "", multiplier: "" });
  };

  return (
    <GridContainer>
      <GridItem xs={12} sm={12} md={12}>
        <Card>
          <CardHeader color="primary">
            <h4 className={classes.cardTitleWhite}>Season Management</h4>
            <p className={classes.cardCategoryWhite}>
              จัดการข้อมูลฤดูกาล/ช่วงเวลา (Seasons)
            </p>
          </CardHeader>
          <CardBody>
            {/* Form Section */}
            <Card style={{ marginBottom: "20px" }}>
              <CardBody>
                <GridContainer>
                  <GridItem xs={12} sm={6} md={3}>
                    <CustomInput
                      labelText="ชื่อฤดูกาล *"
                      id="season-name"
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
                      id="season-description"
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
                      labelText="วันที่เริ่มต้น *"
                      id="start-date"
                      formControlProps={{ fullWidth: true }}
                      inputProps={{
                        type: "date",
                        value: formData.startDate,
                        onChange: (e) =>
                          setFormData({ ...formData, startDate: e.target.value }),
                      }}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={4} md={2}>
                    <CustomInput
                      labelText="วันที่สิ้นสุด *"
                      id="end-date"
                      formControlProps={{ fullWidth: true }}
                      inputProps={{
                        type: "date",
                        value: formData.endDate,
                        onChange: (e) =>
                          setFormData({ ...formData, endDate: e.target.value }),
                      }}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={4} md={2}>
                    <CustomInput
                      labelText="ตัวคูณราคา"
                      id="multiplier"
                      formControlProps={{ fullWidth: true }}
                      inputProps={{
                        type: "number",
                        step: "0.1",
                        value: formData.multiplier,
                        onChange: (e) =>
                          setFormData({ ...formData, multiplier: e.target.value }),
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
                      ชื่อฤดูกาล
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      คำอธิบาย
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      วันที่เริ่มต้น
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      วันที่สิ้นสุด
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      ตัวคูณราคา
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
                  {seasonsList.map((season) => (
                    <TableRow key={season.id}>
                      <TableCell className={classes.tableCell}>
                        <strong>{season.name}</strong>
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {season.description}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {season.startDate}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {season.endDate}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        x{season.multiplier}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        <Chip
                          label={season.status}
                          color="primary"
                          size="small"
                        />
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        <Tooltip title="แก้ไข">
                          <IconButton
                            onClick={() => handleEdit(season)}
                            color="primary"
                            size="small"
                          >
                            <Edit />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="ลบ">
                          <IconButton
                            onClick={() => handleDelete(season.id)}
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

SeasonsList.layout = Admin;

export default SeasonsList;

