"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { verifyResetCode } from "@/auth"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

const formSchema = z.object({
  resetCode: z.string().nonempty('Reset code is required').min(6, 'Reset code must be at least 6 characters'),
})

type FormFields = z.infer<typeof formSchema>

export function VerifyResetCodeForm() {
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState<string>("")
  const router = useRouter()

  const form = useForm<FormFields>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      resetCode: "",
    },
  })

  async function onSubmit(values: FormFields) {
    setMessage(null)
    setError(null)
    setIsLoading(true)

    try {
      const response = await verifyResetCode({ resetCode: values.resetCode })
      if ('statusMsg' in response) {
        setError(response.message)
      } else {
        setMessage(response.message || 'Reset code verified successfully!')
        
        const email = localStorage.getItem('resetPasswordEmail') || ''
        setTimeout(() => {
          router.push(`/reset-password${email ? `?email=${encodeURIComponent(email)}` : ''}`)
        }, 1500)
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="p-6 w-sm">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-center">Verify Reset Code</h2>
        <p className="text-gray-600 text-center mt-2">
          Enter the reset code sent to your email
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="resetCode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Reset Code</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter your reset code"
                    type="text"
                    {...field}
                    disabled={isLoading}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            className="cursor-pointer w-full"
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? 'Verifying...' : 'Verify Code'}
          </Button>
          {message && <p className="text-green-600 text-center">{message}</p>}
          {error && <p className="text-red-600 text-center">{error}</p>}
        </form>
      </Form>
    </Card>
  )
}
