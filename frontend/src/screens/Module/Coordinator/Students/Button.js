const Button = (props) => {
    return(
    <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 w-24 my-2 mb-4"  onClick={props.onClick}>
        {props.text}  
    </button>
    );
}

export default Button; 