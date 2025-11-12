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
import Visibility from "@material-ui/icons/Visibility";
import AttachFile from "@material-ui/icons/AttachFile";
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
import { contracts } from "../../data/mockMasterData";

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

function ContractsList() {
  const useStyles = makeStyles(styles);
  const classes = useStyles();
  const router = useRouter();

  const [contractsList, setContractsList] = useState(contracts);

  const handleAddNew = () => {
    router.push("/admin/contract-form-new");
  };

  const handleEdit = (id) => {
    router.push(`/admin/contract-form-new?id=${id}`);
  };

  const handleViewRates = (id) => {
    router.push(`/admin/contract-rates?contractId=${id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm("คุณต้องการลบสัญญานี้หรือไม่?")) {
      setContractsList(contractsList.filter((c) => c.id !== id));
      alert("ลบข้อมูลเรียบร้อยแล้ว");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "primary";
      case "Pending":
        return "default";
      case "Reject":
        return "secondary";
      default:
        return "default";
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "Active":
        return "ใช้งาน";
      case "Pending":
        return "รออนุมัติ";
      case "Reject":
        return "ปฏิเสธ";
      default:
        return status;
    }
  };

  return (
    <GridContainer>
      <GridItem xs={12} sm={12} md={12}>
        <Card>
          <CardHeader color="primary">
            <h4 className={classes.cardTitleWhite}>
              Contract Management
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
              จัดการสัญญาและอัตราค่าห้องพักกับเอเจนซี่
            </p>
          </CardHeader>
          <CardBody>
            <div className={classes.tableResponsive}>
              <Table className={classes.table}>
                <TableHead className={classes.primaryTableHeader}>
                  <TableRow className={classes.tableHeadRow}>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      ชื่อสัญญา
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      เอเจนซี่
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      กลุ่ม
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      เวอร์ชัน
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      วันที่เริ่มต้น
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      วันที่สิ้นสุด
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      สถานะ
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      ไฟล์
                    </TableCell>
                    <TableCell className={classes.tableCell + " " + classes.tableHeadCell}>
                      จัดการ
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {contractsList.map((contract) => (
                    <TableRow key={contract.id} className={classes.tableBodyRow}>
                      <TableCell className={classes.tableCell}>
                        <strong>{contract.contractName}</strong>
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {contract.agencyName}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {contract.agencyGroup}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {contract.version}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {contract.startDate}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {contract.endDate}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        <Chip
                          label={getStatusLabel(contract.status)}
                          color={getStatusColor(contract.status)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {contract.signatureFile ? (
                          <Tooltip title="มีไฟล์แนบ">
                            <AttachFile fontSize="small" color="primary" />
                          </Tooltip>
                        ) : (
                          <span style={{ color: "#999" }}>-</span>
                        )}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        <Tooltip title="ดูเรทราคา">
                          <IconButton
                            onClick={() => handleViewRates(contract.id)}
                            color="primary"
                            size="small"
                          >
                            <Visibility />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="แก้ไข">
                          <IconButton
                            onClick={() => handleEdit(contract.id)}
                            color="primary"
                            size="small"
                          >
                            <Edit />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="ลบ">
                          <IconButton
                            onClick={() => handleDelete(contract.id)}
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

ContractsList.layout = Admin;

export default ContractsList;

