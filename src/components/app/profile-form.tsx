'use client';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { ProfileData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { User, Briefcase, GraduationCap, Wrench, Trash2, PlusCircle, Image as ImageIcon } from 'lucide-react';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

const profileSchema = z.object({
  personal: z.object({
    fullName: z.string().min(1, "Full name is required"),
    email: z.string().email("Invalid email address").or(z.literal('')),
    phone: z.string().optional(),
    address: z.string().optional(),
    linkedin: z.string().url("Invalid URL").optional().or(z.literal('')),
    website: z.string().url("Invalid URL").optional().or(z.literal('')),
    summary: z.string().optional(),
    profilePicture: z.string().nullable().optional(),
  }),
  experience: z.array(z.object({
    id: z.string(),
    jobTitle: z.string().min(1, "Required"),
    company: z.string().min(1, "Required"),
    location: z.string().optional(),
    startDate: z.string().min(1, "Required"),
    endDate: z.string().min(1, "Required"),
    responsibilities: z.array(z.string()).optional(),
  })),
  education: z.array(z.object({
    id: z.string(),
    institution: z.string().min(1, "Required"),
    degree: z.string().min(1, "Required"),
    fieldOfStudy: z.string().optional(),
    startDate: z.string().min(1, "Required"),
    endDate: z.string().min(1, "Required"),
  })),
  skills: z.array(z.object({
    id: z.string(),
    name: z.string().min(1, "Cannot be empty"),
  })),
});

interface ProfileFormProps {
  initialData: ProfileData;
  onProfileChange: (data: ProfileData) => void;
}

export function ProfileForm({ initialData, onProfileChange }: ProfileFormProps) {
  const form = useForm<ProfileData>({
    resolver: zodResolver(profileSchema),
    defaultValues: initialData,
    mode: 'onChange'
  });

  const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({ control: form.control, name: "experience" });
  const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({ control: form.control, name: "education" });
  const { fields: skillFields, append: appendSkill, remove: removeSkill } = useFieldArray({ control: form.control, name: "skills" });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const subscription = form.watch((value) => onProfileChange(value as ProfileData));
    return () => subscription.unsubscribe();
  }, [form, onProfileChange]);

  const handlePictureUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        form.setValue('personal.profilePicture', reader.result as string, { shouldDirty: true });
      };
      reader.readAsDataURL(file);
    }
  };

  const profilePicture = form.watch('personal.profilePicture');

  return (
    <Form {...form}>
      <form className="space-y-4">
        <Accordion type="multiple" defaultValue={['personal']} className="w-full">
          <AccordionItem value="personal">
            <AccordionTrigger><div className="flex items-center gap-2 font-semibold"><User size={18} /> Personal Details</div></AccordionTrigger>
            <AccordionContent className="space-y-4 p-1 pt-4">
              <FormItem>
                <FormLabel>Profile Picture</FormLabel>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                    {profilePicture ? (
                      <Image src={profilePicture} alt="Profile" width={80} height={80} className="object-cover h-full w-full" />
                    ) : (
                      <ImageIcon className="w-8 h-8 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 space-y-2">
                    <Button type="button" size="sm" variant="outline" onClick={() => fileInputRef.current?.click()}>
                      Upload Image
                    </Button>
                     <Input 
                      type="file" 
                      className="hidden" 
                      ref={fileInputRef} 
                      onChange={handlePictureUpload}
                      accept="image/png, image/jpeg, image/gif"
                    />
                    {profilePicture && (
                       <Button type="button" size="sm" variant="ghost" className="text-destructive" onClick={() => form.setValue('personal.profilePicture', null, { shouldDirty: true })}>
                        Remove
                      </Button>
                    )}
                  </div>
                </div>
              </FormItem>
              <FormField name="personal.fullName" control={form.control} render={({ field }) => <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
              <FormField name="personal.email" control={form.control} render={({ field }) => <FormItem><FormLabel>Email</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
              <FormField name="personal.phone" control={form.control} render={({ field }) => <FormItem><FormLabel>Phone</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
              <FormField name="personal.address" control={form.control} render={({ field }) => <FormItem><FormLabel>Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
              <FormField name="personal.linkedin" control={form.control} render={({ field }) => <FormItem><FormLabel>LinkedIn URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
              <FormField name="personal.website" control={form.control} render={({ field }) => <FormItem><FormLabel>Website URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
              <FormField name="personal.summary" control={form.control} render={({ field }) => <FormItem><FormLabel>Professional Summary</FormLabel><FormControl><Textarea {...field} rows={5} /></FormControl><FormMessage /></FormItem>} />
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="experience">
            <AccordionTrigger><div className="flex items-center gap-2 font-semibold"><Briefcase size={18} /> Work Experience</div></AccordionTrigger>
            <AccordionContent className="space-y-4 p-1 pt-4">
              {expFields.map((field, index) => (
                <div key={field.id} className="p-4 border rounded-lg space-y-2 relative bg-background/50">
                  <FormField name={`experience.${index}.jobTitle`} control={form.control} render={({ field }) => <FormItem><FormLabel>Job Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                  <FormField name={`experience.${index}.company`} control={form.control} render={({ field }) => <FormItem><FormLabel>Company</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                  <FormField name={`experience.${index}.location`} control={form.control} render={({ field }) => <FormItem><FormLabel>Location</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField name={`experience.${index}.startDate`} control={form.control} render={({ field }) => <FormItem><FormLabel>Start Date</FormLabel><FormControl><Input placeholder="e.g., Jan 2020" {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField name={`experience.${index}.endDate`} control={form.control} render={({ field }) => <FormItem><FormLabel>End Date</FormLabel><FormControl><Input placeholder="e.g., Present" {...field} /></FormControl><FormMessage /></FormItem>} />
                  </div>
                  <FormField name={`experience.${index}.responsibilities`} control={form.control} render={({ field }) => <FormItem><FormLabel>Responsibilities</FormLabel><FormControl><Textarea placeholder="Enter one responsibility per line." {...field} onChange={e => field.onChange(e.target.value.split('\n'))} value={(Array.isArray(field.value) ? field.value : []).join('\n')} /></FormControl><FormMessage /></FormItem>} />
                  <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2 text-destructive hover:text-destructive" onClick={() => removeExp(index)}><Trash2 className="h-4 w-4" /></Button>
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" onClick={() => appendExp({ id: crypto.randomUUID(), jobTitle: '', company: '', location: '', startDate: '', endDate: '', responsibilities: [] })}><PlusCircle className="mr-2 h-4 w-4"/>Add Experience</Button>
            </AccordionContent>
          </AccordionItem>

           <AccordionItem value="education">
            <AccordionTrigger><div className="flex items-center gap-2 font-semibold"><GraduationCap size={18} /> Education</div></AccordionTrigger>
            <AccordionContent className="space-y-4 p-1 pt-4">
              {eduFields.map((field, index) => (
                <div key={field.id} className="p-4 border rounded-lg space-y-2 relative bg-background/50">
                  <FormField name={`education.${index}.institution`} control={form.control} render={({ field }) => <FormItem><FormLabel>Institution</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                  <FormField name={`education.${index}.degree`} control={form.control} render={({ field }) => <FormItem><FormLabel>Degree</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                  <FormField name={`education.${index}.fieldOfStudy`} control={form.control} render={({ field }) => <FormItem><FormLabel>Field of Study</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField name={`education.${index}.startDate`} control={form.control} render={({ field }) => <FormItem><FormLabel>Start Date</FormLabel><FormControl><Input placeholder="e.g., Aug 2016" {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField name={`education.${index}.endDate`} control={form.control} render={({ field }) => <FormItem><FormLabel>End Date</FormLabel><FormControl><Input placeholder="e.g., May 2020" {...field} /></FormControl><FormMessage /></FormItem>} />
                  </div>
                  <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2 text-destructive hover:text-destructive" onClick={() => removeEdu(index)}><Trash2 className="h-4 w-4" /></Button>
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" onClick={() => appendEdu({ id: crypto.randomUUID(), institution: '', degree: '', fieldOfStudy: '', startDate: '', endDate: ''})}><PlusCircle className="mr-2 h-4 w-4"/>Add Education</Button>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="skills">
            <AccordionTrigger><div className="flex items-center gap-2 font-semibold"><Wrench size={18} /> Skills</div></AccordionTrigger>
            <AccordionContent className="space-y-4 p-1 pt-4">
              {skillFields.map((field, index) => (
                <div key={field.id} className="flex items-center gap-2">
                  <FormField name={`skills.${index}.name`} control={form.control} render={({ field }) => <FormItem className="flex-1"><FormControl><Input {...field} placeholder="e.g., React" /></FormControl><FormMessage /></FormItem>} />
                  <Button type="button" variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => removeSkill(index)}><Trash2 className="h-4 w-4" /></Button>
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" onClick={() => appendSkill({ id: crypto.randomUUID(), name: ''})}><PlusCircle className="mr-2 h-4 w-4"/>Add Skill</Button>
            </AccordionContent>
          </AccordionItem>

        </Accordion>
      </form>
    </Form>
  );
}
