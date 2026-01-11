const checkField = (refs) => {
    let check = true;
    refs.map((r)=>{
      if(r.current.value == null || r.current.value == ''){
        check=false;
      }
    })
    return check;
  }

export default checkField;