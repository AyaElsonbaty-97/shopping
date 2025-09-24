"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {signIn} from 'next-auth/react'
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "components/ui/form"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useSearchParams } from "next/navigation"
import { Heading1 } from "lucide-react"
import { ForgotPasswordLink } from "./ForgotPasswordLink"


const formSchema = z.object({
  email: z.email('invalid email').nonempty('Email is required'),
    password: z.string().nonempty('Password is required')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/ , 'invalid password'),

})

type FormFields = z.infer<typeof formSchema>

export function LoginForm() {
  let searchParams = useSearchParams();
 const callbackUrl = searchParams.get('callback-url');
 
 
    
  const form = useForm<FormFields>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password : ''
    },
  })
 
  



 async function onSubmit(values: FormFields) {
const response = await signIn('credentials' , {
  callbackUrl : callbackUrl ?? '/',
  redirect:true ,
  email : values.email ,
  password : values.password
})
console.log(response);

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
              <FormLabel>email</FormLabel>
              <FormControl>
                <Input placeholder="Enter your email" type="email" {...field} />
              </FormControl>
             
              <FormMessage />
            </FormItem>
          )}
        />

         <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>password</FormLabel>
              <FormControl>
                <Input placeholder="Enter your password" type="password" {...field} />
              </FormControl>
             
              <FormMessage />
            </FormItem>
          )}
        />
        <Button className="cursor-pointer w-full" type="submit">Submit</Button>
        <ForgotPasswordLink />
              {searchParams.get('error') ? <h1 className="text-destructive text-2xl text-center py-3">{searchParams.get('error')}</h1>: ''}

      </form>
    </Form>

    </Card>
    
  )
}