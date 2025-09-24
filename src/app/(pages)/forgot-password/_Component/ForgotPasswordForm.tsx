"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { forgotPassword } from "@/auth"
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
import { useState } from "react"
import { useRouter } from "next/navigation"

const formSchema = z.object({
  email: z.string().email('Invalid email').nonempty('Email is required'),
})

type FormFields = z.infer<typeof formSchema>

export function ForgotPasswordForm() {
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const form = useForm<FormFields>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  })

  async function onSubmit(values: FormFields) {
    setMessage(null)
    setError(null)
    try {
      const response = await forgotPassword({ email: values.email })
      
      if ((response as any).statusMsg === 'fail' || (response as any).statusMsg === 'error') {
        setError(response.message)
      } else {
        setMessage(response.message)
       
        localStorage.setItem('resetPasswordEmail', values.email)
        
        setTimeout(() => {
          router.push('/verify-reset-code')
        }, 1500)
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    }
  }

  return (
    <Card className="p-6 w-sm">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="Enter your email" type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button className="cursor-pointer w-full" type="submit">Send Reset Link</Button>
          {message && <p className="text-green-600 text-center">{message}</p>}
          {error && <p className="text-red-600 text-center">{error}</p>}
        </form>
      </Form>
    </Card>
  )
}
