<CustomTable column_header={COLUMNS} table_data={MOCK_DATA} sortableColumns={true} onChange={value => handleChange(value)} childComponent= {<button>Dhakichi</button>}/>

const handleChange = (value) =>{
    // console.log(value)
  }
  const COLUMNS = [
    {
      Header: 'Id',
      Footer: 'Id',
      accessor: 'id',
      disableFilters: true,
    },
    {
      Header: 'First Name',
      Footer: 'First Name',
      accessor: 'first_name',
    },
    {
      Header: 'Last Name',
      Footer: 'Last Name',
      accessor: 'last_name',
    },
    {
      Header: 'Date of Birth',
      Footer: 'Date of Birth',
      accessor: 'date_of_birth',
      Cell: ({ value }) => {
        return format(new Date(value), 'DD/MM/YYYY')
      }
    },
    {
      Header: 'Country',
      accessor: 'country',
      Cell: ({ value }) => {
      return <button className="bg-blue-600 text-white p-2" onClick={value => handleChange(value)}> Download </button>}
    },
    {
      Header: 'Phone',
      Footer: 'Phone',
      accessor: 'phone'
    },
    {
      Header: 'Email',
      Footer: 'Email',
      accessor: 'email'
    },
    {
      Header: 'Age',
      Footer: 'Age',
      accessor: 'age'
    },
  ]
