import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
// @material-ui/core components
import { makeStyles } from "@material-ui/core/styles";
import InputLabel from "@material-ui/core/InputLabel";
import FormControl from "@material-ui/core/FormControl";
import MenuItem from "@material-ui/core/MenuItem";
import Select from "@material-ui/core/Select";
// layout for this page
import Admin from "layouts/Admin.js";
// core components
import GridItem from "components/Grid/GridItem.js";
import GridContainer from "components/Grid/GridContainer.js";
import CustomInput from "components/CustomInput/CustomInput.js";
import Button from "components/CustomButtons/Button.js";
import Card from "components/Card/Card.js";
import CardHeader from "components/Card/CardHeader.js";
import CardBody from "components/Card/CardBody.js";
import CardFooter from "components/Card/CardFooter.js";

// Import mock data
import { contracts, agencies } from "../../data/mockMasterData";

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
  formControl: {
    paddingBottom: "10px",
    margin: "27px 0 0 0",
    position: "relative",
    verticalAlign: "unset",
    width: "100%",
  },
  selectLabel: {
    fontSize: "14px",
    textTransform: "uppercase",
    color: "#3C4858",
    fontWeight: "400",
  },
};

function ContractFormNew() {
  const useStyles = makeStyles(styles);
  const classes = useStyles();
  const router = useRouter();
  const { id } = router.query;

  const [formData, setFormData] = useState({
    contractName: "",
    agencyId: "",
    version: "V1.0",
    status: "Pending",
    startDate: "",
    endDate: "",
    email: "",
    remark: "",
  });

  const [fileName, setFileName] = useState("");

  useEffect(() => {
    if (id) {
      const contract = contracts.find((item) => item.id === parseInt(id));
      if (contract) {
        setFormData({
          contractName: contract.contractName,
          agencyId: contract.agencyId,
          version: contract.version,
          status: contract.status,
          startDate: contract.startDate,
          endDate: contract.endDate,
          email: contract.email,
          remark: contract.remark,
        });
        if (contract.signatureFile) {
          setFileName(contract.signatureFile);
        }
      }
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.contractName || !formData.agencyId || !formData.startDate || !formData.endDate) {
      alert("กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน");
      return;
    }

    if (id) {
      alert("อัปเดตสัญญาเรียบร้อยแล้ว");
    } else {
      alert("บันทึกสัญญาเรียบร้อยแล้ว");
    }
    
    router.push("/admin/contracts");
  };

  const handleCancel = () => {
    router.push("/admin/contracts");
  };

  return (
    <GridContainer>
      <GridItem xs={12}>
        <Card>
          <CardHeader color="primary">
            <h4 className={classes.cardTitleWhite}>
              {id ? "แก้ไขสัญญา" : "สร้างสัญญาใหม่"}
            </h4>
            <p className={classes.cardCategoryWhite}>
              {id ? "แก้ไขข้อมูลสัญญากับเอเจนซี่" : "สร้างสัญญาใหม่กับเอเจนซี่"}
            </p>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardBody>
              <GridContainer>
                <GridItem xs={12} md={6}>
                  <CustomInput
                    labelText="ชื่อสัญญา *"
                    id="contract-name"
                    formControlProps={{ fullWidth: true }}
                    inputProps={{
                      name: "contractName",
                      value: formData.contractName,
                      onChange: handleChange,
                      required: true,
                    }}
                  />
                </GridItem>
                <GridItem xs={12} md={6}>
                  <FormControl className={classes.formControl}>
                    <InputLabel className={classes.selectLabel}>
                      เลือกเอเจนซี่ *
                    </InputLabel>
                    <Select
                      name="agencyId"
                      value={formData.agencyId}
                      onChange={handleChange}
                      required
                    >
                      {agencies.map((agency) => (
                        <MenuItem key={agency.id} value={agency.id}>
                          {agency.name} ({agency.groupName})
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </GridItem>
              </GridContainer>
              <GridContainer>
                <GridItem xs={12} md={4}>
                  <CustomInput
                    labelText="เวอร์ชัน"
                    id="version"
                    formControlProps={{ fullWidth: true }}
                    inputProps={{
                      name: "version",
                      value: formData.version,
                      onChange: handleChange,
                    }}
                  />
                </GridItem>
                <GridItem xs={12} md={4}>
                  <CustomInput
                    labelText="วันที่เริ่มต้น *"
                    id="start-date"
                    formControlProps={{ fullWidth: true }}
                    inputProps={{
                      name: "startDate",
                      type: "date",
                      value: formData.startDate,
                      onChange: handleChange,
                      required: true,
                    }}
                  />
                </GridItem>
                <GridItem xs={12} md={4}>
                  <CustomInput
                    labelText="วันที่สิ้นสุด *"
                    id="end-date"
                    formControlProps={{ fullWidth: true }}
                    inputProps={{
                      name: "endDate",
                      type: "date",
                      value: formData.endDate,
                      onChange: handleChange,
                      required: true,
                    }}
                  />
                </GridItem>
              </GridContainer>
              <GridContainer>
                <GridItem xs={12} md={6}>
                  <FormControl className={classes.formControl}>
                    <InputLabel className={classes.selectLabel}>
                      สถานะ *
                    </InputLabel>
                    <Select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      required
                    >
                      <MenuItem value="Pending">Pending (รออนุมัติ)</MenuItem>
                      <MenuItem value="Active">Active (ใช้งาน)</MenuItem>
                      <MenuItem value="Reject">Reject (ปฏิเสธ)</MenuItem>
                    </Select>
                  </FormControl>
                </GridItem>
                <GridItem xs={12} md={6}>
                  <CustomInput
                    labelText="อีเมลติดต่อ"
                    id="email"
                    formControlProps={{ fullWidth: true }}
                    inputProps={{
                      name: "email",
                      type: "email",
                      value: formData.email,
                      onChange: handleChange,
                    }}
                  />
                </GridItem>
              </GridContainer>
              <GridContainer>
                <GridItem xs={12}>
                  <div style={{ marginTop: "27px" }}>
                    <InputLabel className={classes.selectLabel}>
                      ไฟล์ลายเซ็น
                    </InputLabel>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileChange}
                      style={{ marginTop: "10px" }}
                    />
                    {fileName && <p style={{ marginTop: "10px", color: "#4caf50" }}>ไฟล์: {fileName}</p>}
                  </div>
                </GridItem>
              </GridContainer>
              <GridContainer>
                <GridItem xs={12}>
                  <CustomInput
                    labelText="หมายเหตุ"
                    id="remark"
                    formControlProps={{ fullWidth: true }}
                    inputProps={{
                      name: "remark",
                      value: formData.remark,
                      onChange: handleChange,
                      multiline: true,
                      rows: 3,
                    }}
                  />
                </GridItem>
              </GridContainer>
            </CardBody>
            <CardFooter>
              <Button color="primary" type="submit">
                {id ? "อัปเดตสัญญา" : "บันทึกสัญญา"}
              </Button>
              <Button color="default" onClick={handleCancel}>
                ยกเลิก
              </Button>
            </CardFooter>
          </form>
        </Card>
      </GridItem>
    </GridContainer>
  );
}

ContractFormNew.layout = Admin;

export default ContractFormNew;

