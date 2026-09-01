# Validation Conventions

## Purpose

Define standards for form validation, runtime payload checking, and input sanitization across the application.

## Core Validation Stack

- **Schema Definition:** `zod`
- **Form Management:** `react-hook-form`
- **Resolver Bridge:** `@hookform/resolvers/zod`

## Schema Design & Type Inference

All form schemas must be defined with Zod. TypeScript types should be inferred directly from the schema using `z.infer<typeof schema>` to avoid type drift:

```ts
import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters").max(500),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
```

## Form Wiring Pattern

Connect schemas to React Hook Form using `zodResolver`:

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormInput } from "./contact.schema";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactFormInput) => {
    // Invoke API mutation
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email")} />
      {errors.email && <p className="text-destructive text-sm">{errors.email.message}</p>}
      <button type="submit" disabled={isSubmitting}>Submit</button>
    </form>
  );
}
```

## Boundaries & Principles

1. **UX vs Security Boundary:**
   Client-side validation improves user feedback and prevents unnecessary network round-trips. It is an **experience enhancement**, not a security guarantee. The backend API must independently enforce validation.
2. **Pre-Transport Validation:**
   Form validation occurs prior to dispatching HTTP requests via the API client.
3. **Co-location:**
   Schemas should live in the feature directory (e.g. `src/components/features/<feature>/<feature>.schema.ts`) unless the schema is shared across multiple features, in which case it should be placed in `src/lib/schemas/*`.
4. **User-Oriented Feedback:**
   Validation error messages must be clear, actionable, and non-technical.
