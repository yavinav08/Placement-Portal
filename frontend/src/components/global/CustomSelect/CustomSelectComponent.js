import React, { useState } from "react";
import Select, { createFilter, components } from "react-select";
import cx from "classnames";
import PropTypes from "prop-types";

const CustomSelect = (props) => {
  const {
    className,
    options,
    value,
    onChange,
    multi,
    isLabel,
    labelClassName,
    selectClassName,
    isRequired,
    label,
    inputRef,
    defaultValue,
    style,
    disabled,
  } = props;
  const handleMultiChange = (e) => {
    onChange && props.onChange(e);
  };
  const handleOnChange = (e) => {
    onChange && props.onChange(e.value);
  };

  return (
    <div style={style} className={className}>
      {isLabel ? (
        <label className={labelClassName}>
          {label}
          {isRequired && <span className="text-red-500"> *</span>}
        </label>
      ) : null}
      <Select
        ref={inputRef}
        isClearable
        isMulti={multi}
        // defaultValue={value}
        isDisabled={props.disabled}
        options={options} // Options should be an array of key value pairs of the form { value: '', label: '' }
        onChange={multi ? handleMultiChange : handleOnChange}
        className={selectClassName}
        defaultInputValue={defaultValue}
        {...(value?{value}:{})}
        classNamePrefix="react-select"
      />
    </div>
  );
};
CustomSelect.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.any.isRequired,
      label: PropTypes.string.isRequired,
    })
  ).isRequired,

  /* Whether each option can be clearable, false by default */
  onChange: PropTypes.func,
  onMultiChange: PropTypes.func,
  className: PropTypes.string,
  selectClassName: PropTypes.string,
  isLabel: PropTypes.bool,
  labelClassName: PropTypes.string,
  value: PropTypes.any,
  multi: PropTypes.bool,
  style: PropTypes.object,
  defaultValue: PropTypes.string,
  disabled: PropTypes.bool,
};
CustomSelect.defaultProps = {
  className: "",
  multi: false,
  defaultValue: "",
  style: {},
  disabled:false
};
export default CustomSelect;
