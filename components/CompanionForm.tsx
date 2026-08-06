'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, Controller } from "react-hook-form"
import * as z from "zod"
import { subjects } from "@/constants"
// 1. Changed redirect to useRouter for client-side actions
import { useRouter } from "next/navigation"; 

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { createCompanion } from "@/lib/actions/companions.actions"

const formSchema = z.object({
  name: z.string().min(1, "Companion name is required"),
  subject: z.string().min(1, "Subject is required"),
  topic: z.string().min(1, "Topic is required"),
  voice: z.string().min(1, "Voice is required"),
  style: z.string().min(1, "Style is required"),
  duration: z.coerce.number().min(1, "Duration is required"),
})

const CompanionForm = () => {
  // 2. Initialize the router
  const router = useRouter(); 

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      subject: "",
      topic: "",
      voice: "",
      style: "",
      duration: 15,
    },
  })

  const onSubmit = async (values: any) => {
    try {
      const companion = await createCompanion(values)

      // 3. Added proper curly braces and switched to router.push
      if (companion) {
        router.push(`/companions/${companion.id}`)
      } else {
        // 4. Fixed named argument typo in console.log
        console.log('failed to create a companion');
        router.push('/');
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

      {/* NAME */}
      <Controller
        name="name"
        control={form.control}
        render={({ field, fieldState }) => (
          <div>
            <label>Companion name</label>
            <Input {...field} placeholder="Enter the companion name" className="input" />
            {fieldState.error && (
              <p className="text-red-500 text-sm">
                {fieldState.error.message}
              </p>
            )}
          </div>
        )}
      />

      {/* SUBJECT */}
      <Controller
        name="subject"
        control={form.control}
        render={({ field, fieldState }) => (
          <div>
            <label>Subject</label>
            <Select
                   
                    value={field.value}
                    onValueChange={field.onChange}
                     defaultValue={field.value}
                  >
                    <SelectTrigger
                      className="input capitalize"
                    >
                      <SelectValue placeholder="Select the Subject" />
                    </SelectTrigger>
                    <SelectContent position="item-aligned">
                     
                    <SelectItem value="auto">Auto</SelectItem>
                      <SelectSeparator />
                      {subjects.map((subject) => (
                        <SelectItem key={subject} value={subject} className="capitalize">
                          {subject}
                        </SelectItem>
                        ))}
                       
                    </SelectContent>
                  </Select>
          </div>
        )}
      />

      {/* TOPIC */}
      <Controller
        name="topic"
        control={form.control}
        render={({ field, fieldState }) => (
          <div>
            <label>What should the companion help with</label>
            <textarea {...field} placeholder="Ex. Derivatives & integrals" className="input" />
            {fieldState.error && (
              <p className="text-red-500 text-sm">
                {fieldState.error.message}
              </p>
            )}
          </div>
        )}
      />

      {/* VOICE */}
       
        <Controller
        name="voice" // 5. Fixed copy-paste field name bug (was "subject")
        control={form.control}
        render={({ field, fieldState }) => (
          <div>
            <label>Voice</label>
            <Select
                   
                    value={field.value}
                    onValueChange={field.onChange}
                     defaultValue={field.value}
                  >
                    <SelectTrigger
                      className="input"
                    >
                      <SelectValue placeholder="Select the voice" />
                    </SelectTrigger>
                    <SelectContent position="item-aligned">
                     
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                      
                       
                       
                    </SelectContent>
                  </Select>
          </div>
        )}
      />

      {/* STYLE */}
      <Controller
        name="style" // 6. Fixed copy-paste field name bug (was "subject")
        control={form.control}
        render={({ field, fieldState }) => (
          <div>
            <label>Style</label>
            <Select
                   
                    value={field.value}
                    onValueChange={field.onChange}
                     defaultValue={field.value}
                  >
                    <SelectTrigger
                      className="input"
                    >
                      <SelectValue placeholder="Select the style" />
                    </SelectTrigger>
                    <SelectContent position="item-aligned">
                     
                    <SelectItem value="formal">Formal</SelectItem>
                    <SelectItem value="casual">Casual</SelectItem>
                      
                       
                       
                    </SelectContent>
                  </Select>
          </div>
        )}
      />

      {/* DURATION */}
      <Controller
        name="duration"
        control={form.control}
        render={({ field, fieldState }) => (
          <div>
            <label>Estimated session duration in minutes</label>
            <Input type="number" placeholder="15" {...field} className="input"/>
           
          </div>
        )}
      />

      <Button type="submit" className="w-full">
        Create Companion
      </Button>
    </form>
  )
}

export default CompanionForm
