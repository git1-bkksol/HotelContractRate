import React from "react";
import PropTypes from "prop-types";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";

const styles = {
  grid: {
    margin: "0 auto",             // ✅ จัดกลางแทน margin ลบเดิม
    width: "100%",                // ✅ ให้ container กว้างเต็มพื้นที่
    padding: "0 15px",            // ✅ ระยะขอบเท่าเดิม ดูไม่ชิดเกินไป
    boxSizing: "border-box",      // ✅ ให้ padding รวมใน width
  },
};

const useStyles = makeStyles(styles);

export default function GridContainer(props) {
  const classes = useStyles();
  const { children, className = "", ...rest } = props;

  // รวม className จากภายนอกด้วย (เช่นหน้า Login ที่ส่ง override มา)
  return (
    <Grid container {...rest} className={`${classes.grid} ${className}`}>
      {children}
    </Grid>
  );
}

GridContainer.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
};
