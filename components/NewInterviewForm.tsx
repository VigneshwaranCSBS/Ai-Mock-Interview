"use client";

import { z } from "zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useState } from "react";

import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import FormField from "@/components/FormField";
import { Controller } from "react-hook-form";
import {
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";

const newInterviewSchema = z.object({
  role: z.string().min(2, "Role is required"),
  level: z.enum(["beginner", "intermediate", "expert"], {
    message: "Please select a level",
  }),
  type: z.enum(["technical", "behavioral", "mixed"], {
    message: "Please select an interview type",
  }),
  techstack: z
    .array(z.string())
    .min(1, "Select at least one technology")
    .max(5, "Maximum 5 technologies allowed"),
  amount: z.coerce
    .number()
    .min(1, "Minimum 1 question required")
    .max(20, "Maximum 20 questions allowed"),
});

type NewInterviewFormData = z.infer<typeof newInterviewSchema>;

interface NewInterviewFormProps {
  userId: string;
  onSuccess?: () => void;
}

const TECH_STACKS = [
  "React",
  "Node.js",
  "Python",
  "JavaScript",
  "TypeScript",
  "Vue.js",
  "Angular",
  "NextJS",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "AWS",
  "Docker",
  "GraphQL",
  "REST API",
];

const LEVELS = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "expert", label: "Expert" },
];

const INTERVIEW_TYPES = [
  { value: "technical", label: "Technical" },
  { value: "behavioral", label: "Behavioral" },
  { value: "mixed", label: "Mixed" },
];

const NewInterviewForm = ({ userId, onSuccess }: NewInterviewFormProps) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);

  const form = useForm<NewInterviewFormData>({
    resolver: zodResolver(newInterviewSchema),
    defaultValues: {
      role: "",
      level: "intermediate",
      type: "technical",
      techstack: [],
      amount: 5,
    },
  });

  const handleTechToggle = (tech: string) => {
    setSelectedTechs((prev) => {
      const updated = prev.includes(tech)
        ? prev.filter((t) => t !== tech)
        : [...prev, tech];

      form.setValue("techstack", updated);
      form.trigger("techstack");

      return updated;
    });
  };

  const onSubmit = async (data: NewInterviewFormData) => {
    try {
      setIsLoading(true);

      // Call API to create interview
      const response = await fetch("/api/interviews/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          userId,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to create interview");
      }

      const result = await response.json();

      toast.success("Interview created successfully!");

      if (onSuccess) {
        onSuccess();
      } else {
        router.push(`/interview/${result.interviewId}`);
      }
    } catch (error) {
      console.error("Error creating interview:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to create interview"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Role Input */}
          <FormField
            control={form.control}
            name="role"
            label="Job Role"
            placeholder="e.g., Frontend Developer, Full Stack Developer"
          />

          {/* Level Selection */}
          <div>
            <FormLabel className="label">Experience Level</FormLabel>
            <Controller
              control={form.control}
              name="level"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="flex gap-4 mt-2">
                      {LEVELS.map((level) => (
                        <label
                          key={level.value}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <input
                            type="radio"
                            value={level.value}
                            checked={field.value === level.value}
                            onChange={(e) => field.onChange(e.target.value)}
                            className="w-4 h-4"
                          />
                          <span className="text-sm">{level.label}</span>
                        </label>
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Interview Type Selection */}
          <div>
            <FormLabel className="label">Interview Type</FormLabel>
            <Controller
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="flex gap-4 mt-2">
                      {INTERVIEW_TYPES.map((type) => (
                        <label
                          key={type.value}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <input
                            type="radio"
                            value={type.value}
                            checked={field.value === type.value}
                            onChange={(e) => field.onChange(e.target.value)}
                            className="w-4 h-4"
                          />
                          <span className="text-sm">{type.label}</span>
                        </label>
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Tech Stack Selection */}
          <div>
            <FormLabel className="label">
              Technologies ({selectedTechs.length}/5)
            </FormLabel>
            <Controller
              control={form.control}
              name="techstack"
              render={({ fieldState: { error } }) => (
                <FormItem>
                  <FormControl>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                      {TECH_STACKS.map((tech) => (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => handleTechToggle(tech)}
                          className={`px-4 py-2 rounded-lg border-2 transition-colors font-medium text-sm ${
                            selectedTechs.includes(tech)
                              ? "border-primary bg-primary text-white"
                              : "border-gray-300 hover:border-primary"
                          }`}
                        >
                          {tech}
                        </button>
                      ))}
                    </div>
                  </FormControl>
                  {error && (
                    <p className="text-red-500 text-sm mt-2">{error.message}</p>
                  )}
                </FormItem>
              )}
            />
          </div>

          {/* Number of Questions */}
          <div>
            <FormLabel className="label">Number of Questions</FormLabel>
            <Controller
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="flex items-center gap-4 mt-2">
                      <input
                        type="range"
                        min="1"
                        max="20"
                        value={field.value}
                        onChange={(e) => field.onChange(parseInt(e.target.value))}
                        className="flex-1 h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
                      />
                      <span className="text-lg font-semibold w-12 text-center">
                        {field.value}
                      </span>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-4 justify-end pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" className="btn-primary" disabled={isLoading}>
              {isLoading ? "Creating..." : "Start Interview"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default NewInterviewForm;
