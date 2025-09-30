import { LoaderIcon } from 'lucide-react'
import React from 'react'

const LoaderBtn = ({isSubmitting, text = 'UPDATE'}: {isSubmitting: boolean, text?: string}) => {
  return (
    <>
      {isSubmitting ? (
                  <LoaderIcon className="animate-[spin_1.5s_linear_infinite] mx-auto" />
                ) : (
                  text
                )}
    </>
  )
}

export default LoaderBtn
