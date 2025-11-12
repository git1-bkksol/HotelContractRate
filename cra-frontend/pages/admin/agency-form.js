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
import { agencies, agencyGroups } from "../../data/mockMasterData";

const styles = {
  cardCategoryWhite: {
    color: "rgba(255,255,255,.62)",
    margin: "0",
    fontSize: "14px",
    marginTop: "0",
    marginBottom: "0",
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

function AgencyForm() {
  const useStyles = makeStyles(styles);
  const classes = useStyles();
  const router = useRouter();
  const { id } = router.query;

  // State สำหรับเก็บข้อมูลฟอร์ม
  const [formData, setFormData] = useState({
    name: "",
    groupId: "",
    contactPerson: "",
    email: "",
    phone: "",
    address: "",
    taxId: "",
    status: "Active",
  });

  // โหลดข้อมูลเมื่ออยู่ในโหมด Edit
  useEffect(() => {
    if (id) {
      const agency = agencies.find((item) => item.id === parseInt(id));
      if (agency) {
        setFormData({
          name: agency.name,
          groupId: agency.groupId,
          contactPerson: agency.contactPerson,
          email: agency.email,
          phone: agency.phone,
          address: agency.address,
          taxId: agency.taxId,
          status: agency.status,
        });
      }
    }
  }, [id]);

  // ฟังก์ชันสำหรับจัดการการเปลี่ยนแปลงข้อมูลในฟอร์ม
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // ฟังก์ชันสำหรับบันทึกข้อมูล
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.groupId || !formData.email) {
      alert("กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน");
      return;
    }

    if (id) {
      // Update mode
      alert("อัปเดตข้อมูล Agency เรียบร้อยแล้ว");
      console.log("Update data:", formData);
    } else {
      // Insert mode
      alert("บันทึกข้อมูล Agency เรียบร้อยแล้ว");
      console.log("Insert data:", formData);
    }
    
    // กลับไปหน้า agencies
    router.push("/admin/agencies");
  };

  // ฟังก์ชันสำหรับยกเลิก
  const handleCancel = () => {
    router.push("/admin/agencies");
  };

  return (
    <div>
      <GridContainer>
        <GridItem xs={12} sm={12} md={12}>
          <Card>
            <CardHeader color="primary">
              <h4 className={classes.cardTitleWhite}>
                {id ? "แก้ไขข้อมูล Agency" : "เพิ่มข้อมูล Agency"}
              </h4>
              <p className={classes.cardCategoryWhite}>
                {id ? "แก้ไขข้อมูลเอเจนซี่" : "กรอกข้อมูลเอเจนซี่ใหม่"}
              </p>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardBody>
                <GridContainer>
                  <GridItem xs={12} sm={12} md={6}>
                    <CustomInput
                      labelText="ชื่อเอเจนซี่ *"
                      id="agency-name"
                      formControlProps={{
                        fullWidth: true,
                      }}
                      inputProps={{
                        name: "name",
                        value: formData.name,
                        onChange: handleChange,
                        required: true,
                      }}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={12} md={6}>
                    <FormControl className={classes.formControl}>
                      <InputLabel className={classes.selectLabel}>
                        กลุ่มเอเจนซี่ *
                      </InputLabel>
                      <Select
                        name="groupId"
                        value={formData.groupId}
                        onChange={handleChange}
                        required
                      >
                        {agencyGroups.map((group) => (
                          <MenuItem key={group.id} value={group.id}>
                            {group.name} - {group.description}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </GridItem>
                </GridContainer>
                <GridContainer>
                  <GridItem xs={12} sm={12} md={6}>
                    <CustomInput
                      labelText="ผู้ติดต่อ"
                      id="contact-person"
                      formControlProps={{
                        fullWidth: true,
                      }}
                      inputProps={{
                        name: "contactPerson",
                        value: formData.contactPerson,
                        onChange: handleChange,
                      }}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={12} md={6}>
                    <CustomInput
                      labelText="อีเมล *"
                      id="email"
                      formControlProps={{
                        fullWidth: true,
                      }}
                      inputProps={{
                        name: "email",
                        type: "email",
                        value: formData.email,
                        onChange: handleChange,
                        required: true,
                      }}
                    />
                  </GridItem>
                </GridContainer>
                <GridContainer>
                  <GridItem xs={12} sm={12} md={6}>
                    <CustomInput
                      labelText="เบอร์โทรศัพท์"
                      id="phone"
                      formControlProps={{
                        fullWidth: true,
                      }}
                      inputProps={{
                        name: "phone",
                        value: formData.phone,
                        onChange: handleChange,
                      }}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={12} md={6}>
                    <CustomInput
                      labelText="เลขประจำตัวผู้เสียภาษี"
                      id="tax-id"
                      formControlProps={{
                        fullWidth: true,
                      }}
                      inputProps={{
                        name: "taxId",
                        value: formData.taxId,
                        onChange: handleChange,
                      }}
                    />
                  </GridItem>
                </GridContainer>
                <GridContainer>
                  <GridItem xs={12} sm={12} md={8}>
                    <CustomInput
                      labelText="ที่อยู่"
                      id="address"
                      formControlProps={{
                        fullWidth: true,
                      }}
                      inputProps={{
                        name: "address",
                        value: formData.address,
                        onChange: handleChange,
                        multiline: true,
                        rows: 2,
                      }}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={12} md={4}>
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
                        <MenuItem value="Active">Active</MenuItem>
                        <MenuItem value="Inactive">Inactive</MenuItem>
                      </Select>
                    </FormControl>
                  </GridItem>
                </GridContainer>
              </CardBody>
              <CardFooter>
                <Button color="primary" type="submit">
                  {id ? "อัปเดตข้อมูล" : "บันทึกข้อมูล"}
                </Button>
                <Button color="default" onClick={handleCancel}>
                  ยกเลิก
                </Button>
              </CardFooter>
            </form>
          </Card>
        </GridItem>
      </GridContainer>
    </div>
  );
}

AgencyForm.layout = Admin;

export default AgencyForm;

