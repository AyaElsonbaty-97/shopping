import React from 'react'
import { ForgotPasswordForm } from './_Component/ForgotPasswordForm'

export default function ForgotPassword() {
  return (
    <div className="min-h-[60vh] flex flex-col justify-center items-center gap-8">
      <h1 className='text-4xl font-bold'>Forgot Password</h1>
      <ForgotPasswordForm />
    </div>
  )
}
