import React from 'react'
import { InputGroup, Label } from '@admin-bro/design-system'

const MyReactComponent = props => {
  const { record, property } = props
  const value = record.params[property.name]
  // console.log(record,value,property)
  return (
    <InputGroup>
      Here
    </InputGroup>
  )
}

export default MyReactComponent