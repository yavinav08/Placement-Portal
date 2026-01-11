import React from 'react';
import PropTypes from 'prop-types';

const InputField = React.forwardRef(({value, label, placeholder, type, onChange, classNameInput, classNameDiv, classNameLabel,classNameError,isRequired, errorMessage, name}, ref) => {
    return (
        <div className={classNameDiv}>
            {label && <label className={classNameLabel}>
                <div>
                {label}{
                    isRequired && <span className="text-red-500"> *</span>
                }
                </div>
                </label>
                }
            <input
                type={type}
                value={value}
                name={name}
                className= {classNameInput}
                placeholder={placeholder}
                onChange={onChange}
                required={isRequired}
                ref={ref}
            />
            {errorMessage && <p className={classNameError}>{errorMessage}</p>}
        </div>
    )
});

InputField.propTypes = {
    value: PropTypes.string,
    label: PropTypes.string,
    placeholder: PropTypes.string,
    type: PropTypes.string,
    onChange: PropTypes.func,
    classNameDiv: PropTypes.string.isRequired,
    classNameLabel: PropTypes.string.isRequired,
    classNameInput: PropTypes.string.isRequired,
    classNameError: PropTypes.string.isRequired,
    errorMessage: PropTypes.string,
    name: PropTypes.string
};

InputField.defaultProps = {
  value: '',
  label: '',
  placeholder: '',
  type: 'text',
};

export default InputField;