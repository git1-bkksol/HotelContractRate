import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
// @material-ui/core components
import { makeStyles } from "@material-ui/core/styles";
import IconButton from "@material-ui/core/IconButton";
import Tooltip from "@material-ui/core/Tooltip";
import Chip from "@material-ui/core/Chip";
import InputLabel from "@material-ui/core/InputLabel";
import FormControl from "@material-ui/core/FormControl";
import MenuItem from "@material-ui/core/MenuItem";
import Select from "@material-ui/core/Select";
// @material-ui/icons
import Edit from "@material-ui/icons/Edit";
import Delete from "@material-ui/icons/Delete";
import Add from "@material-ui/icons/Add";
import ArrowBack from "@material-ui/icons/ArrowBack";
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
import { contracts, rates, seasons, agencyGroups, roomTypes } from "../../data/mockMasterData";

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
  backButton: {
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
    backgroundColor: "transparent",
    borderSpacing: "0",
    borderCollapse: "collapse",
  },
  tableHeadCell: {
    color: "inherit",
    fontSize: "0.9em",
    fontWeight: "500",
  },
  tableCell: {
    lineHeight: "1.42857143",
    padding: "8px 6px",
    verticalAlign: "middle",
    fontSize: "0.75rem",
  },
  primaryTableHeader: {
    background: "linear-gradient(60deg, #ab47bc, #8e24aa)",
    boxShadow:
      "0 12px 20px -10px rgba(156, 39, 176, 0.28), 0 4px 20px 0px rgba(0, 0, 0, 0.12), 0 7px 8px -5px rgba(156, 39, 176, 0.2)",
  },
  formControl: {
    paddingBottom: "10px",
    margin: "27px 0 0 0",
    position: "relative",
    width: "100%",
  },
  selectLabel: {
    fontSize: "14px",
    textTransform: "uppercase",
    color: "#3C4858",
    fontWeight: "400",
  },
};

function ContractRates() {
  const useStyles = makeStyles(styles);
  const classes = useStyles();
  const router = useRouter();
  const { contractId } = router.query;

  const [contract, setContract] = useState(null);
  const [ratesList, setRatesList] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    seasonId: "",
    groupId: "",
    roomTypeId: "",
    fromDate: "",
    toDate: "",
    barPrice: "",
    offerPrice: "",
  });

  useEffect(() => {
    if (contractId) {
      const foundContract = contracts.find((c) => c.id === parseInt(contractId));
      setContract(foundContract);
      
      const contractRates = rates.filter((r) => r.contractId === parseInt(contractId));
      setRatesList(contractRates);
    }
  }, [contractId]);

  const handleBack = () => {
    router.push("/admin/contracts");
  };

  const handleEdit = (rate) => {
    setEditingId(rate.id);
    setFormData({
      seasonId: rate.seasonId,
      groupId: rate.groupId,
      roomTypeId: rate.roomTypeId,
      fromDate: rate.fromDate,
      toDate: rate.toDate,
      barPrice: rate.barPrice,
      offerPrice: rate.offerPrice,
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("คุณต้องการลบเรทนี้หรือไม่?")) {
      setRatesList(ratesList.filter((r) => r.id !== id));
      alert("ลบข้อมูลเรียบร้อยแล้ว");
    }
  };

  const handleSave = () => {
    if (!formData.seasonId || !formData.groupId || !formData.roomTypeId || 
        !formData.fromDate || !formData.toDate || !formData.barPrice || !formData.offerPrice) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }

    const season = seasons.find((s) => s.id === parseInt(formData.seasonId));
    const group = agencyGroups.find((g) => g.id === parseInt(formData.groupId));
    const roomType = roomTypes.find((rt) => rt.id === parseInt(formData.roomTypeId));

    if (editingId) {
      setRatesList(
        ratesList.map((r) =>
          r.id === editingId
            ? {
                ...r,
                ...formData,
                seasonName: season?.name,
                groupName: group?.name,
                roomTypeName: roomType?.name,
                discount: Math.round(((formData.barPrice - formData.offerPrice) / formData.barPrice) * 100),
              }
            : r
        )
      );
      alert("อัปเดตเรทเรียบร้อยแล้ว");
    } else {
      const newRate = {
        id: Math.max(...ratesList.map((r) => r.id), 0) + 1,
        contractId: parseInt(contractId),
        ...formData,
        seasonName: season?.name,
        groupName: group?.name,
        roomTypeName: roomType?.name,
        discount: Math.round(((formData.barPrice - formData.offerPrice) / formData.barPrice) * 100),
        status: "Active",
      };
      setRatesList([...ratesList, newRate]);
      alert("เพิ่มเรทเรียบร้อยแล้ว");
    }

    setEditingId(null);
    setFormData({
      seasonId: "",
      groupId: "",
      roomTypeId: "",
      fromDate: "",
      toDate: "",
      barPrice: "",
      offerPrice: "",
    });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      seasonId: "",
      groupId: "",
      roomTypeId: "",
      fromDate: "",
      toDate: "",
      barPrice: "",
      offerPrice: "",
    });
  };

  if (!contract) {
    return <div>Loading...</div>;
  }

  return (
    <GridContainer>
      <GridItem xs={12}>
        <Card>
          <CardHeader color="primary">
            <h4 className={classes.cardTitleWhite}>
              Rate Management: {contract.contractName}
              <Button
                color="white"
                aria-label="back"
                justIcon
                round
                className={classes.backButton}
                onClick={handleBack}
              >
                <ArrowBack />
              </Button>
            </h4>
            <p className={classes.cardCategoryWhite}>
              จัดการเรทราคาสำหรับสัญญา {contract.agencyName}
            </p>
          </CardHeader>
          <CardBody>
            {/* Rate Form */}
            <Card style={{ marginBottom: "20px", background: "#f5f5f5" }}>
              <CardBody>
                <h5 style={{ marginTop: 0 }}>{editingId ? "แก้ไขเรท" : "เพิ่มเรทใหม่"}</h5>
                <GridContainer>
                  <GridItem xs={12} sm={6} md={2}>
                    <FormControl className={classes.formControl}>
                      <InputLabel className={classes.selectLabel}>Season *</InputLabel>
                      <Select
                        value={formData.seasonId}
                        onChange={(e) => setFormData({ ...formData, seasonId: e.target.value })}
                      >
                        {seasons.map((s) => (
                          <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </GridItem>
                  <GridItem xs={12} sm={6} md={2}>
                    <FormControl className={classes.formControl}>
                      <InputLabel className={classes.selectLabel}>Group *</InputLabel>
                      <Select
                        value={formData.groupId}
                        onChange={(e) => setFormData({ ...formData, groupId: e.target.value })}
                      >
                        {agencyGroups.map((g) => (
                          <MenuItem key={g.id} value={g.id}>{g.name}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </GridItem>
                  <GridItem xs={12} sm={6} md={2}>
                    <FormControl className={classes.formControl}>
                      <InputLabel className={classes.selectLabel}>Room Type *</InputLabel>
                      <Select
                        value={formData.roomTypeId}
                        onChange={(e) => setFormData({ ...formData, roomTypeId: e.target.value })}
                      >
                        {roomTypes.map((rt) => (
                          <MenuItem key={rt.id} value={rt.id}>{rt.name}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </GridItem>
                  <GridItem xs={6} sm={3} md={1}>
                    <CustomInput
                      labelText="From Date *"
                      id="from-date"
                      formControlProps={{ fullWidth: true }}
                      inputProps={{
                        type: "date",
                        value: formData.fromDate,
                        onChange: (e) => setFormData({ ...formData, fromDate: e.target.value }),
                      }}
                    />
                  </GridItem>
                  <GridItem xs={6} sm={3} md={1}>
                    <CustomInput
                      labelText="To Date *"
                      id="to-date"
                      formControlProps={{ fullWidth: true }}
                      inputProps={{
                        type: "date",
                        value: formData.toDate,
                        onChange: (e) => setFormData({ ...formData, toDate: e.target.value }),
                      }}
                    />
                  </GridItem>
                  <GridItem xs={6} sm={3} md={2}>
                    <CustomInput
                      labelText="BAR Price *"
                      id="bar-price"
                      formControlProps={{ fullWidth: true }}
                      inputProps={{
                        type: "number",
                        value: formData.barPrice,
                        onChange: (e) => setFormData({ ...formData, barPrice: e.target.value }),
                      }}
                    />
                  </GridItem>
                  <GridItem xs={6} sm={3} md={2}>
                    <CustomInput
                      labelText="Offer Price *"
                      id="offer-price"
                      formControlProps={{ fullWidth: true }}
                      inputProps={{
                        type: "number",
                        value: formData.offerPrice,
                        onChange: (e) => setFormData({ ...formData, offerPrice: e.target.value }),
                      }}
                    />
                  </GridItem>
                </GridContainer>
                <GridContainer>
                  <GridItem xs={12}>
                    <Button color="primary" onClick={handleSave}>
                      {editingId ? "อัปเดต" : "เพิ่มเรท"}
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

            {/* Rates Table */}
            <div className={classes.tableResponsive}>
              <Table className={classes.table}>
                <TableHead className={classes.primaryTableHeader}>
                  <TableRow>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>Group</TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>Season</TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>From Date</TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>To Date</TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>Room Type</TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>BAR</TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>Rate (Offer)</TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>Discount</TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>จัดการ</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {ratesList.map((rate) => (
                    <TableRow key={rate.id}>
                      <TableCell className={classes.tableCell}>{rate.groupName}</TableCell>
                      <TableCell className={classes.tableCell}>{rate.seasonName}</TableCell>
                      <TableCell className={classes.tableCell}>{rate.fromDate}</TableCell>
                      <TableCell className={classes.tableCell}>{rate.toDate}</TableCell>
                      <TableCell className={classes.tableCell}>{rate.roomTypeName}</TableCell>
                      <TableCell className={classes.tableCell}>฿{rate.barPrice?.toLocaleString()}</TableCell>
                      <TableCell className={classes.tableCell}>฿{rate.offerPrice?.toLocaleString()}</TableCell>
                      <TableCell className={classes.tableCell}>
                        <Chip label={`${rate.discount}%`} color="primary" size="small" />
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        <Tooltip title="แก้ไข">
                          <IconButton onClick={() => handleEdit(rate)} color="primary" size="small">
                            <Edit fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="ลบ">
                          <IconButton onClick={() => handleDelete(rate.id)} color="secondary" size="small">
                            <Delete fontSize="small" />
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

ContractRates.layout = Admin;

export default ContractRates;

