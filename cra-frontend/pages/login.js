import React, { useState } from "react";
import { useRouter } from "next/router";
import Auth from "../layouts/Auth.js";
import { makeStyles } from "@material-ui/core/styles";
import InputAdornment from "@material-ui/core/InputAdornment";
import Icon from "@material-ui/core/Icon";
import Email from "@material-ui/icons/Email";
import GridContainer from "components/Grid/GridContainer.js";
import GridItem from "components/Grid/GridItem.js";
import CustomInput from "components/CustomInput/CustomInput.js";
import Button from "components/CustomButtons/Button.js";
import Card from "components/Card/Card.js";
import CardBody from "components/Card/CardBody.js";
import CardHeader from "components/Card/CardHeader.js";
import CardFooter from "components/Card/CardFooter.js";

const useStyles = makeStyles({
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(60deg, #ab47bc, #8e24aa)",
    padding: "20px",
  },
  gridItem: {
    width: "100%",
    maxWidth: "420px",
  },
  card: {
    width: "100%", // ✅ บังคับ card เต็มกรอบ gridItem
    overflow: "visible",
  },
  cardHeader: {
    background: "linear-gradient(60deg, #ab47bc, #8e24aa)",
    boxShadow:
      "0 12px 20px -10px rgba(156, 39, 176, 0.28), 0 4px 20px 0px rgba(0, 0, 0, 0.12), 0 7px 8px -5px rgba(156, 39, 176, 0.2)",
    textAlign: "center",
    padding: "20px 16px",
    width: "100%",
    borderTopLeftRadius: "12px",
    borderTopRightRadius: "12px",
    margin: "0", // ✅ ล้าง margin ลบของ CardHeader เดิม
    transform: "none", // ✅ กันไม่ให้ลอย
  },
  cardTitleWhite: {
    color: "#FFFFFF",
    fontWeight: "400",
    fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
    marginBottom: "5px",
    lineHeight: "1.4",
    letterSpacing: "0.3px",
    whiteSpace: "normal",
    wordWrap: "break-word",
    wordBreak: "break-word",
  },
  cardCategoryWhite: {
    color: "rgba(255,255,255,.8)",
    textAlign: "center",
    fontSize: "13px",
  },
  textCenter: {
    textAlign: "center",
  },
  errorText: {
    color: "#f44336",
    fontSize: "14px",
    marginTop: "10px",
    textAlign: "center",
  },
});

export default function Login() {
  const classes = useStyles();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email || !password) {
      setError("กรุณากรอก Email และ Password");
      setLoading(false);
      return;
    }

    if (email === "admin@hotel.com" && password === "admin123") {
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userName", "Admin User");
      setTimeout(() => {
        router.push("/admin/contracts");
      }, 500);
    } else {
      setError("Email หรือ Password ไม่ถูกต้อง");
      setLoading(false);
    }
  };

  return (
    <div className={classes.container}>
      <GridContainer justify="center">
        <GridItem xs={12} sm={10} md={6} lg={4} className={classes.gridItem}>
          <Card className={classes.card}>
            <CardHeader color="primary" className={classes.cardHeader}>
              <h4 className={classes.cardTitleWhite}>
                Hotel Contract Rate System
              </h4>
              <p className={classes.cardCategoryWhite}>
                ระบบจัดการสัญญาและอัตราค่าห้องพัก
              </p>
            </CardHeader>
            <form onSubmit={handleLogin}>
              <CardBody>
                <CustomInput
                  labelText="Email"
                  id="email"
                  formControlProps={{ fullWidth: true }}
                  inputProps={{
                    type: "email",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    autoComplete: "email",
                  }}
                />
                <CustomInput
                  labelText="Password"
                  id="password"
                  formControlProps={{ fullWidth: true }}
                  inputProps={{
                    type: "password",
                    value: password,
                    onChange: (e) => setPassword(e.target.value),
                    autoComplete: "current-password",
                  }}
                />
                {error && <p className={classes.errorText}>{error}</p>}
                <div
                  style={{
                    marginTop: "20px",
                    fontSize: "12px",
                    color: "#999",
                    textAlign: "center",
                  }}
                >
                  <p>Demo Account:</p>
                  <p>Email: admin@hotel.com</p>
                  <p>Password: admin123</p>
                </div>
              </CardBody>
              <CardFooter className={classes.textCenter}>
                <Button
                  color="primary"
                  size="lg"
                  type="submit"
                  disabled={loading}
                  style={{ width: "100%" }}
                >
                  {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </GridItem>
      </GridContainer>
    </div>
  );
}

Login.layout = Auth;
