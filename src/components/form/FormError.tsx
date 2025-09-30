import React from 'react'
import { FieldError } from 'react-hook-form'

const FormError = ({ fieldName }: { fieldName: FieldError | undefined }) => {
  return (
    <>
      {fieldName && (
        <span className="text-err text-sm mt-1">
          {fieldName.message}
        </span>
      )}
    </>
  )
}

export default FormError
