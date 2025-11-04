"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormField,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

// ✅ Define Zod schema for validation
const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters long." })
    .max(50, { message: "Name must be less than 50 characters." }),
  email: z
    .email({ message: "Invalid email address." })
    .min(1, { message: "Email is required." }),
  message: z
    .string()
    .min(10, { message: "Message must be at least 10 characters long." })
    .max(500, { message: "Message must be less than 500 characters." }),
});

// ✅ Infer TypeScript type from schema
type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function ContactForm() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const [submitted, setSubmitted] = React.useState(false);

  const onSubmit = (data: ContactFormValues) => {
    console.log("Form submitted", data);
    setSubmitted(true);
    form.reset();
  };

  if (submitted) {
    return (
      <div
        className="max-w-lg mx-auto p-6 bg-green-50 border border-green-200 rounded-lg shadow-lg my-8 text-center"
        role="status"
        aria-live="polite"
      >
        <p className="text-green-700 font-semibold mb-2">
          ✅ Thank you for contacting us! We’ll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <section className="max-w-xl mx-auto p-8 bg-white rounded-lg shadow-lg my-10 space-y-6">
      <h2 className="text-2xl font-bold text-red-600 mb-6 text-center">
        Contact Us
      </h2>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6"
          noValidate
        >
          {/* Name Field */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your Name</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Enter your name"
                    className="w-full p-3 rounded-md"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Email Field */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    placeholder="Enter your email"
                    className="w-full p-3 rounded-md"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Message Field */}
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Message</FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    rows={4}
                    placeholder="Enter your message"
                    className="w-full p-3 rounded-md"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full hover:cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-5 rounded-md transition duration-200"
          >
            Submit
          </Button>
        </form>
      </Form>

      {/* Developers Info Footer */}
      <footer className="mt-8 bg-gray-50 p-4 rounded-lg shadow-inner text-sm text-gray-700 max-w-2xl mx-auto">
        <h3 className="font-semibold mb-2">Developers Info:</h3>
        <p>Name: Nayan Bramhane, Krishna Yadav, Vrutej Bhoir</p>
        <p>Email: nayan.m.bramhane@gmail.com</p>
        <p>
          College: DES Navinchandra Mehta Institute of Technology and
          Development, Mumbai
        </p>
      </footer>
    </section>
  );
}
